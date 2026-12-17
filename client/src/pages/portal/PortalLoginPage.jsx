import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Eye, EyeOff, Lock } from 'lucide-react';
import logo from '../../assets/logo.png';
import { postJson } from '../../lib/api';

export default function PortalLoginPage({ role }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [resetEmail, setResetEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetMsg, setResetMsg] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isAdmin = role === 'admin';
  const isBuilder = role === 'builder';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await postJson('/auth/login', { email, password, role });
      localStorage.setItem('ultima_token', res.token);
      localStorage.setItem('ultima_user', JSON.stringify(res.user));
      navigate(isAdmin ? '/admin/dashboard' : isBuilder ? '/builder/dashboard' : '/franchise/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{isAdmin ? 'Admin Login' : isBuilder ? 'Builder Partner Login' : 'Franchise Partner Login'} | ULTIMA BUILDERS</title>
      </Helmet>

      <div className="min-h-screen bg-[#09251B] flex items-center justify-center p-6 font-ui">
        <div className="w-full max-w-md bg-[#FAF8F2] border border-[#C5A46D]/40 p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-3">
            <div className="inline-flex p-3 bg-[#09251B] border border-[#C5A46D]/40">
              <img src={logo} alt="ULTIMA BUILDERS" className="h-12 w-auto" />
            </div>
            <p className="font-nav text-[11px] uppercase tracking-[0.25em] text-[#C5A46D]">
              {isAdmin ? 'Admin Control Center' : isBuilder ? 'Builder Partner Portal' : 'Franchise Partner Portal'}
            </p>
            <h1 className="font-editorial text-3xl text-[#12372A]">
              {isAdmin ? 'Administrator Sign In' : isBuilder ? 'Builder Sign In' : 'Partner Sign In'}
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-1.5">
                Email Address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isAdmin ? 'admin@ultimabuilders.com' : 'franchise@ultimabuilders.com'}
                className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-white text-sm focus:outline-none focus:border-[#C5A46D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#12372A] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  required
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-white text-sm focus:outline-none focus:border-[#C5A46D] pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                  aria-label="Toggle password visibility"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-[#DC2626] bg-red-50 border border-red-200 p-3">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#12372A] text-[#FAF8F2] font-nav text-xs font-semibold uppercase tracking-wider hover:bg-[#09251B] disabled:opacity-60"
            >
              <Lock className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            </button>

            <div className="text-right">
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-xs text-[#12372A] hover:text-[#C5A46D] underline"
              >
                Forgot Password?
              </button>
            </div>
          </form>

          {forgotOpen && (
            <div className="pt-4 border-t border-[#DDD8CE] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#12372A]">
                Reset Password {forgotStep === 1 ? '(Step 1: Verify & Send OTP)' : '(Step 2: Enter OTP & New Password)'}
              </p>

              {forgotStep === 1 ? (
                <>
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="Registered email"
                    className="w-full px-3 py-2 border border-[#DDD8CE] bg-white text-xs"
                  />
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Current password"
                    className="w-full px-3 py-2 border border-[#DDD8CE] bg-white text-xs"
                  />
                </>
              ) : (
                <>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6-digit OTP"
                    className="w-full px-3 py-2 border border-[#DDD8CE] bg-white text-xs"
                  />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New password (min 6 chars)"
                    className="w-full px-3 py-2 border border-[#DDD8CE] bg-white text-xs"
                  />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full px-3 py-2 border border-[#DDD8CE] bg-white text-xs"
                  />
                </>
              )}

              {resetMsg && <p className="text-xs text-[#12372A]">{resetMsg}</p>}
              <div className="flex gap-2">
                {forgotStep === 1 ? (
                  <button
                    type="button"
                    disabled={resetLoading}
                    onClick={async () => {
                      setResetLoading(true);
                      setResetMsg('');
                      try {
                        const res = await postJson('/auth/request-otp', { email: resetEmail, currentPassword });
                        setResetMsg(res.message);
                        setForgotStep(2);
                      } catch (err) {
                        setResetMsg(err.message);
                      } finally {
                        setResetLoading(false);
                      }
                    }}
                    className="px-4 py-2 bg-[#C5A46D] text-[#09251B] text-xs font-semibold disabled:opacity-50"
                  >
                    {resetLoading ? 'Sending OTP...' : 'Send OTP'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={resetLoading}
                    onClick={async () => {
                      setResetLoading(true);
                      setResetMsg('');
                      try {
                        const res = await postJson('/auth/reset-password', {
                          email: resetEmail,
                          otp,
                          newPassword,
                          confirmPassword,
                        });
                        setResetMsg(res.message);
                        setForgotStep(1);
                      } catch (err) {
                        setResetMsg(err.message);
                      } finally {
                        setResetLoading(false);
                      }
                    }}
                    className="px-4 py-2 bg-[#C5A46D] text-[#09251B] text-xs font-semibold disabled:opacity-50"
                  >
                    {resetLoading ? 'Updating...' : 'Update Password'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setForgotOpen(false);
                    setForgotStep(1);
                    setResetMsg('');
                  }}
                  className="px-4 py-2 border border-[#DDD8CE] text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
