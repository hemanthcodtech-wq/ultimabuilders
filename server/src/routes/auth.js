import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { z } from 'zod';
import { sql } from '../db/index.js';
import { sendMail } from '../config/mailer.js';

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['admin', 'franchise', 'builder']).optional(),
});

const JWT_SECRET = process.env.JWT_SECRET || 'ultima_builders_dev_secret';

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

router.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid email or password format' });
  }
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const { email, password, role } = parsed.data;
  const rows = await sql`SELECT id, name, email, password_hash, role FROM users WHERE email = ${email} LIMIT 1`;
  const user = rows[0];

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  if (role && user.role !== role) {
    return res.status(403).json({ error: `Account is not registered as ${role}` });
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

router.get('/dashboard', requireAuth, async (req, res) => {
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const enquiries = await sql`SELECT * FROM construction_enquiries ORDER BY created_at DESC LIMIT 20`;
  const franchises =
    req.user.role === 'admin'
      ? await sql`SELECT * FROM franchise_applications ORDER BY created_at DESC LIMIT 20`
      : [];
  const builders =
    req.user.role === 'admin'
      ? await sql`SELECT * FROM builder_registrations ORDER BY created_at DESC LIMIT 20`
      : [];

  res.json({ enquiries, franchises, builders });
});

router.post('/request-otp', async (req, res) => {
  const { email, currentPassword } = req.body;
  if (!email || !currentPassword) {
    return res.status(400).json({ error: 'Email and current password are required' });
  }
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const rows = await sql`SELECT id, name, email, password_hash FROM users WHERE email = ${email} LIMIT 1`;
  const user = rows[0];
  if (!user || !(await bcrypt.compare(currentPassword, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid email or current password' });
  }

  const otp = String(crypto.randomInt(100000, 999999));
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

  await sql`
    INSERT INTO password_otps (email, otp, expires_at)
    VALUES (${email}, ${otp}, ${expiresAt})
  `;

  await sendMail({
    to: email,
    subject: 'ULTIMA BUILDERS — Password Reset OTP',
    html: `
      <div style="font-family: Arial, sans-serif; color: #12372A;">
        <h3>Password Reset Verification</h3>
        <p>Your 6-digit OTP to reset your password is: <strong style="font-size: 20px;">${otp}</strong></p>
        <p>This OTP is valid for 10 minutes.</p>
      </div>
    `,
  });

  return res.json({ message: 'OTP sent to your email address.' });
});

router.post('/reset-password', async (req, res) => {
  const { email, otp, newPassword, confirmPassword } = req.body;
  if (!email || !otp || !newPassword || newPassword.length < 6) {
    return res.status(400).json({ error: 'Email, OTP, and new password (min 6 chars) are required' });
  }
  if (newPassword !== confirmPassword) {
    return res.status(400).json({ error: 'New password and confirm password do not match' });
  }
  if (!sql) return res.status(503).json({ error: 'Database not configured' });

  const otpRows = await sql`
    SELECT id FROM password_otps
    WHERE email = ${email} AND otp = ${otp} AND used = FALSE AND expires_at > NOW()
    ORDER BY created_at DESC LIMIT 1
  `;
  if (!otpRows[0]) {
    return res.status(400).json({ error: 'Invalid or expired OTP' });
  }

  const hash = await bcrypt.hash(newPassword, 10);
  await sql`UPDATE users SET password_hash = ${hash} WHERE email = ${email}`;
  await sql`UPDATE password_otps SET used = TRUE WHERE id = ${otpRows[0].id}`;

  return res.json({ message: 'Password updated successfully. You can now sign in.' });
});

export default router;
