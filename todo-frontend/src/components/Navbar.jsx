import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="glass sticky top-0 z-30 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl gradient-vibrant flex items-center justify-center shadow-md shadow-violet-500/20">
              <span className="text-lg font-bold text-white">✓</span>
            </div>
            <span className="text-lg font-bold text-gradient">Taskflow</span>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* User pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <div className="w-6 h-6 rounded-full gradient-ocean flex items-center justify-center text-xs font-bold text-white">
                {user?.username?.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm text-slate-300 font-medium">{user?.username}</span>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/30 hover:text-red-400 rounded-xl transition-all duration-300"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
