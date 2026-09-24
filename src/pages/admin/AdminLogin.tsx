import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Shield, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const fn = mode === 'login' ? signIn : signUp;
    const { error } = await fn(email, password);

    if (error) {
      setError(error);
      setLoading(false);
      return;
    }

    if (mode === 'login') {
      navigate('/admin/dashboard');
    } else {
      setError('');
      setLoading(false);
      setMode('login');
      setError('Account created! Please sign in.');
    }
  };

  return (
    <div className="min-h-screen bg-black hero-gradient spider-web-bg flex items-center justify-center px-6">
      <div className="absolute inset-0 web-pattern opacity-20" />

      <div className="relative z-10 w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8 group">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center group-hover:glow-red transition-all">
            <Shield className="w-7 h-7 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-2xl text-white">
            WEB<span className="text-red-500">SPIDER</span>
          </span>
        </Link>

        <div className="card-gradient rounded-2xl p-8">
          <h1 className="font-display text-2xl text-white text-center mb-2">
            {mode === 'login' ? 'Admin Login' : 'Create Account'}
          </h1>
          <p className="text-gray-400 text-sm text-center mb-8">
            {mode === 'login'
              ? 'Sign in to access your CRM dashboard'
              : 'Sign up to start managing your agency'}
          </p>

          {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm mb-4 p-3 rounded-lg bg-red-600/10 border border-red-600/20">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                  placeholder="admin@webspider.agency"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/50 border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-6">
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError('');
              }}
              className="text-sm text-gray-400 hover:text-red-500 transition-colors"
            >
              {mode === 'login'
                ? "Don't have an account? Sign up"
                : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>

        <Link to="/" className="block text-center text-sm text-gray-500 hover:text-red-500 transition-colors mt-6">
          Back to website
        </Link>
      </div>
    </div>
  );
}
