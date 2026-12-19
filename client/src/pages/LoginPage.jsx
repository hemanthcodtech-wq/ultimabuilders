import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Lock, Shield, Building2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { postJson } from '../lib/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await postJson('/auth/login', { email, password, role });
      localStorage.setItem('ultima_token', res.token);
      localStorage.setItem('ultima_user', JSON.stringify(res.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Portal Login | ULTIMA BUILDERS</title>
      </Helmet>

      <PageHero
        label="PARTNER & ADMIN PORTAL"
        title="Sign In to ULTIMA BUILDERS."
        description="Secure access for ULTIMA BUILDERS Administrators and Franchise Partners."
      />

      <section className="py-20 bg-[#F7F7F9]">
        <div className="max-w-md mx-auto px-6">
          <div className="bg-white border border-[#DDD8CE] p-6 md:p-8 space-y-6 font-ui shadow-sm">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex items-center justify-center gap-2 py-2.5 text-xs font-nav uppercase tracking-wider border ${
                  role === 'admin'
                    ? 'bg-[#111133] text-[#F7F7F9] border-[#111133]'
                    : 'bg-[#F7F7F9] text-[#252A28] border-[#DDD8CE]'
                }`}
              >
                <Shield className="w-3.5 h-3.5 text-[#C9A66B]" />
                <span>Admin</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('franchise')}
                className={`flex items-center justify-center gap-2 py-2.5 text-xs font-nav uppercase tracking-wider border ${
                  role === 'franchise'
                    ? 'bg-[#111133] text-[#F7F7F9] border-[#111133]'
                    : 'bg-[#F7F7F9] text-[#252A28] border-[#DDD8CE]'
                }`}
              >
                <Building2 className="w-3.5 h-3.5 text-[#C9A66B]" />
                <span>Franchise</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-1.5">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === 'admin' ? 'admin@ultimabuilders.com' : 'partner@ultimabuilders.com'}
                  className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm focus:outline-none focus:border-[#C9A66B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#111133] mb-1.5">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 border border-[#DDD8CE] bg-[#F7F7F9] text-sm focus:outline-none focus:border-[#C9A66B]"
                />
              </div>

              {error && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#C9A66B] text-[#050522] font-nav text-xs font-semibold uppercase tracking-wider hover:bg-[#b5935c] disabled:opacity-60"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{loading ? 'Signing In...' : `Sign In as ${role === 'admin' ? 'Admin' : 'Franchise Partner'}`}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
