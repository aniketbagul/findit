import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, PlusSquare, LayoutDashboard, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = ({ user, setUser }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    return (
        <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50 px-4 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-white tracking-widest uppercase">
                    FindIt
                </Link>

                <div className="flex items-center gap-6">
                    <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white">
                        <Search size={18} />
                        <span className="hidden sm:inline">Explore</span>
                    </Link>

                    {user ? (
                        <>
                            <Link to="/add-item" className="flex items-center gap-2 text-gray-400 hover:text-white">
                                <PlusSquare size={18} />
                                <span className="hidden sm:inline">Post</span>
                            </Link>
                            <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white">
                                <LayoutDashboard size={18} />
                                <span className="hidden sm:inline">Dashboard</span>
                            </Link>
                            <div className="flex items-center gap-4 ml-2 border-l border-gray-800 pl-4">
                                <span className="text-gray-300 text-sm hidden md:inline">{user.name}</span>
                                <button onClick={handleLogout} className="text-gray-500 hover:text-red-500">
                                    <LogOut size={18} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-gray-400 hover:text-white">Login</Link>
                            <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
