
import React, { useState } from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon';

interface AuthPageProps {
  onLogin: (email: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
    }

    // Mock authentication - assume success for any valid input
    onLogin(email);
  };

  return (
    <div className="min-h-screen bg-brand-primary flex flex-col items-center justify-center p-4 font-sans">
      <div className="mb-8 text-center animate-fade-in-down">
        <div className="flex justify-center mb-4">
            <div className="bg-brand-secondary p-4 rounded-full shadow-lg border border-brand-accent/30">
                 <ChartBarIcon className="w-12 h-12 text-brand-success" />
            </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">AI Portfolio Balancer</h1>
        <p className="text-brand-light text-lg">Optimize your investments with AI-driven insights</p>
      </div>
      
      <div className="bg-brand-secondary w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-brand-accent/20">
        <div className="p-8">
            <h2 className="text-2xl font-semibold text-white mb-6 text-center">
                {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            
            {error && (
                <div className="bg-red-900/50 border border-brand-danger text-red-200 text-sm px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-brand-light text-sm font-medium mb-2">Email Address</label>
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-brand-primary border border-brand-accent text-white rounded-lg px-4 py-3 focus:outline-none focus:border-brand-success focus:ring-1 focus:ring-brand-success transition-colors placeholder-brand-light/50"
                        placeholder="you@example.com"
                    />
                </div>
                <div>
                    <label className="block text-brand-light text-sm font-medium mb-2">Password</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-brand-primary border border-brand-accent text-white rounded-lg px-4 py-3 focus:outline-none focus:border-brand-success focus:ring-1 focus:ring-brand-success transition-colors placeholder-brand-light/50"
                        placeholder="••••••••"
                    />
                </div>

                <button 
                    type="submit"
                    className="w-full bg-brand-success hover:bg-green-500 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg mt-2"
                >
                    {isLogin ? 'Sign In' : 'Sign Up'}
                </button>
            </form>
        </div>
        <div className="bg-brand-primary/50 p-4 text-center border-t border-brand-accent/20">
            <p className="text-brand-light text-sm">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                    onClick={() => {
                        setIsLogin(!isLogin);
                        setError('');
                    }}
                    className="text-brand-success font-semibold hover:underline hover:text-green-400 transition-colors"
                >
                    {isLogin ? 'Sign Up' : 'Log In'}
                </button>
            </p>
        </div>
      </div>
    </div>
  );
};
