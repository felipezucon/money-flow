import { useAuth } from '@/context/authContext';
import { HandCoinsIcon, LogOutIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router';

interface NavLink {
  name: string;
  path: string;
}

const Header = () => {
  const { authState, signOut } = useAuth();

  const { pathname } = useLocation();
  const navLink: NavLink[] = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Transações', path: '/transactions' },
  ];

  const renderAvatar = () => {
    if (authState.user?.photoURL) {
      return (
        <img
          src={authState.user.photoURL}
          alt={`Foto de perfil do(a) ${authState.user.displayName}`}
          className="w-10 h-10 rounded-full border  border-gray-700"
        />
      );
    }
    return (
      <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center bg-primary-500 text-white">
        {authState.user?.displayName?.charAt(0)}
      </div>
    );
  };

  const handleSignOut = () => {
    signOut();
  };

  return (
    <header className="bg-gray-900 border-b border-gray-700">
      <div className="container-app">
        <div className="flex items-center justify-between py-4">
          {/* LOGO */}
          <Link to="/" className="flex gap-2 text-2xl text-primary-500 items-center font-bold">
            <HandCoinsIcon size={32} /> MoneyFlow
          </Link>
          {/* NAV DESKTOP */}
          <nav className="hidden md:flex space-x-4">
            {navLink.map((link) => (
              <Link
                to={link.path}
                key={link.path}
                className={
                  pathname === link.path
                    ? 'text-primary-500 bg-primary-500/20 rounded-md h-10 px-3 py-2'
                    : 'hover:text-primary-500 hover:bg-primary-500/20 text-gray-400 rounded-md h-10 px-3 py-2'
                }
              >
                {link.name}
              </Link>
            ))}
          </nav>
          {/* NAV MOBILE */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {renderAvatar()} <span>{authState.user?.displayName}</span>{' '}
              </div>{' '}
              <button
                type="button"
                onClick={handleSignOut}
                className="hover:text-red-300 hover:bg-red-500 p-2 rounded-full flex items-center justify-center cursor-pointer"
              >
                <LogOutIcon className="text-gray-200" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
