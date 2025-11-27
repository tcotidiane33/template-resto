import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { logout } from '../../store/slices/authSlice';
import CartIcon from '../cart/CartIcon';

export default function Header() {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-800 hover:text-blue-600 transition">
            Restaurant Français
          </Link>
          <div className="flex gap-4 items-center text-sm md:text-base">
            <Link to="/" className="hover:text-blue-600 transition">Accueil</Link>
            <Link to="/menu" className="hover:text-blue-600 transition">Menu</Link>
            <Link to="/about" className="hover:text-blue-600 transition">À Propos</Link>
            <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
            <Link to="/reservation" className="hover:text-blue-600 transition">Réserver</Link>
            <div className="text-blue-600 hover:text-blue-800 transition">
              <CartIcon />
            </div>
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <Link to="/admin" className="hover:text-blue-600">Admin</Link>
                )}
                <Link to="/profile" className="hover:text-blue-600">
                  {user?.firstName}
                </Link>
                <Link to="/orders" className="hover:text-blue-600">Commandes</Link>
                <button onClick={handleLogout} className="text-red-600 hover:text-red-800">
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-600">Connexion</Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  Inscription
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

