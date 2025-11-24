
import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import { User } from './types';
import { SYSTEM_USERS } from './config/authCredentials';
import { Lock, User as UserIcon, Key, AlertCircle, Info } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  // Login Form State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Helper for demo
  const [showDemoCreds, setShowDemoCreds] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network delay for realism
    setTimeout(() => {
      const user = SYSTEM_USERS.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
      
      if (user) {
        setCurrentUser({
          id: username, // using username as ID for simplicity
          name: user.name,
          role: user.role
        });
        setShowLogin(false);
        // Reset form
        setUsername('');
        setPassword('');
      } else {
        setError('Invalid credentials. Please check your username and password.');
      }
      setIsLoading(false);
    }, 800);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (currentUser) {
    return <Dashboard user={currentUser} onLogout={handleLogout} />;
  }

  if (showLogin) {
    return (
      <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4 relative overflow-hidden">
         {/* Background Pattern */}
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative overflow-hidden animate-slide-in z-10">
          <div className="absolute top-0 left-0 w-full h-2 bg-brand-orange"></div>
          
          <div className="text-center mb-8">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
              <Lock className="w-10 h-10 text-brand-orange" />
            </div>
            <h2 className="text-3xl font-display font-bold text-gray-900">Secure Portal</h2>
            <p className="text-gray-500 mt-1">Babtee Logistics Management System</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 flex items-start gap-3 rounded">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  required
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div>
               <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
               <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Key className="h-5 w-5 text-gray-400" />
                </div>
               <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition" 
               />
               </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full bg-brand-orange text-white font-bold py-4 rounded-lg shadow-lg transform transition-all duration-200 hover:bg-orange-700 hover:scale-[1.02] active:scale-95 flex justify-center items-center ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                'Access System'
              )}
            </button>
          </form>

          {/* Demo Credentials Helper */}
          <div className="mt-6">
             <button 
                type="button"
                onClick={() => setShowDemoCreds(!showDemoCreds)}
                className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 mx-auto"
             >
                <Info className="w-3 h-3" />
                {showDemoCreds ? 'Hide Demo Credentials' : 'View Demo Credentials'}
             </button>

             {showDemoCreds && (
                 <div className="mt-4 p-4 bg-gray-50 border border-gray-100 rounded-lg text-xs text-gray-600 space-y-2 animate-in fade-in slide-in-from-top-2">
                     <p className="font-bold border-b pb-1">For Demonstration Purposes:</p>
                     <div className="grid grid-cols-2 gap-2">
                         {SYSTEM_USERS.map(u => (
                             <div key={u.username} className="flex flex-col">
                                 <span className="font-bold">{u.role}:</span>
                                 <span className="font-mono text-gray-500 cursor-pointer hover:text-brand-orange" onClick={() => { setUsername(u.username); setPassword(u.password); }}>
                                    {u.username} / {u.password}
                                 </span>
                             </div>
                         ))}
                     </div>
                     <p className="text-[10px] text-center text-gray-400 mt-2 italic">Click credentials to auto-fill</p>
                 </div>
             )}
          </div>

          <div className="mt-4 text-center border-t border-gray-100 pt-4">
            <button 
              onClick={() => setShowLogin(false)} 
              className="text-sm text-gray-500 hover:text-brand-orange transition font-medium"
            >
              &larr; Return to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <LandingPage onLoginClick={() => setShowLogin(true)} />;
};

export default App;
