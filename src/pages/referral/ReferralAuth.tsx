import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { Shield, Mail, Lock, User, ArrowRight, AlertCircle, Gift } from 'lucide-react';

function generateReferralCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'WS-';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export default function ReferralAuth() {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (mode === 'signup') {
      const { error: signUpError } = await signUp(email, password);
      if (signUpError) {
        setError(signUpError);
        setLoading(false);
        return;
      }

      // Create partner profile
      const { data: userData } = await supabase.auth.getUser();
      if (userData.user) {
        let code = generateReferralCode();
        // Ensure uniqueness
        let attempts = 0;
        while (attempts < 5) {
          const { data: existing } = await supabase
            .from('referral_partners')
            .select('id')
            .eq('referral_code', code)
            .maybeSingle();
          if (!existing) break;
          code = generateReferralCode();
          attempts++;
        }

        const { error: partnerError } = await supabase.from('referral_partners').insert({
          user_id: userData.user.id,
          referral_code: code,
          name,
          email,
        });

        if (partnerError) {
          console.error('partner profile creation failed', partnerError);
          setError('Account created but profile setup failed. Please contact support.');
          setLoading(false);
          return;
        }
      }
      navigate('/referral/dashboard');
    } else {
      const { error: signInError } = await signIn(email, password);
      if (signInError) {
        setError(signInError);
        setLoading(false);
        return;
      }
      navigate('/referral/dashboard');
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
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
              <Gift className="w-5 h-5 text-red-500" />
            </div>
            <h1 className="font-display text-2xl text-white">
              {mode === 'login' ? 'Partner Login' : 'Become a Partner'}
            </h1>
          </div>
          <p className="text-gray-400 text-sm mb-8">
            {mode === 'login'
              ? 'Sign in to your referral dashboard'
              : 'Join our referral program and earn commission on every project you bring in'}
          </p>

          {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm mb-4 p-3 rounded-lg bg-red-600/10 border border-red-600/20">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-black/50 border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:border-red-600 focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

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
                  placeholder="you@example.com"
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
                  placeholder="Min 6 characters"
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
                : 'Already a partner? Sign in'}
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
