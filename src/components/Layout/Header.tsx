import React from 'react';
import { Coffee, User, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  title?: string;
  showProfile?: boolean;
  showNotification?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, showProfile = false, showNotification = false }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-emerald-500 text-white px-4 py-6 rounded-b-3xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Coffee className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">KopiKu</h1>
            {user && <p className="text-emerald-100 text-sm">Hello, {user.name}</p>}
          </div>
        </div>
        
        {showProfile && user && (
          <div className="flex items-center space-x-3">
            {showNotification && (
              <button className="p-2 hover:bg-emerald-600 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={logout}
              className="p-2 hover:bg-emerald-600 rounded-full transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;