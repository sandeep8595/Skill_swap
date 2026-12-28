import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assests/image/logo.png';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut } from 'lucide-react';
import api from '../api/axios'

const Navbar = () => {
    const { user , setUser} = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleNavigate = (path) => {
        setMenuOpen(false);
        navigate(path);
    };

    const handleLogout = async () => {
        try {
            await api.post("/auth/logout");
        } catch (err) {
            console.error("Logout error:", err);
        } finally {
            setUser(null);
            setMenuOpen(false);
            navigate("/login");
        }
    };

    return (
        <>
            {/* Fixed Navbar with Glass Background */}
            <header className="fixed top-0 left-0 right-0 z-40 border-b border-slate-800/80 bg-slate-950/80 shadow-lg shadow-slate-950/40 backdrop-blur-md">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    {/* Logo */}
                    <div className="flex cursor-pointer items-center gap-2">
                        <Link to={"/"}>
                            <figure className="w-10">
                                <img src={logo} alt="Skill Swop" className="rounded-xl" />
                            </figure>
                        </Link>
                        <h1 className="hidden text-lg font-semibold tracking-tight text-gray-100 sm:block" onClick={() => navigate("/")}>
                            Skill Swop
                        </h1>
                    </div>

                    {/* nav Item  */}

                    <ul className='flex gap-2 invisible sm:visible'>
                        <li className='text-gray-400 text-sm hover:text-gray-200'><Link to={'/myswap'}>MySwap</Link></li>
                        <li className='text-gray-400 text-sm hover:text-gray-200' ><Link to={'/profile'}>Profile</Link></li>
                        <li className='text-gray-400 text-sm hover:text-gray-200 ' ><Link to={'/about'}
                        >About us</Link></li>

                    </ul>

                    {/* Right Side Buttons (Desktop) + Menu Icon (Mobile) */}
                    <ul className="flex items-center gap-3">

                        {
                            !user ? (
                                <>
                                    <li className="hidden sm:block">
                                        <button
                                            type="button"
                                            className="cursor-pointer px-3 py-1.5 text-sm font-medium text-gray-300 transition hover:text-white"
                                            onClick={() => navigate("/login")}
                                        >
                                            Login
                                        </button>
                                    </li>
                                    <li className="hidden sm:block">
                                        <button
                                            type="button"
                                            className="cursor-pointer rounded-lg border-0 bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-1.5 text-sm font-medium text-white shadow-md shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-purple-500 active:scale-95"
                                            onClick={() => navigate("/register")}
                                        >
                                            Sign Up
                                        </button>
                                    </li>
                                </>
                            ) : (
                                <li className="hidden sm:block">
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 text-sm font-medium text-red-300 transition hover:bg-red-500/20 hover:text-red-200 active:scale-95"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Logout
                                    </button>
                                </li>
                            )
                        }





                        {/* MenuBar Icon */}
                        <li className="sm:hidden">
                            <button
                                type="button"
                                aria-label="Open menu"
                                onClick={() => setMenuOpen((prev) => !prev)}
                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-gray-200 transition hover:border-indigo-500/60 hover:text-white"
                            >
                                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </button>
                        </li>
                    </ul>
                </div>

            </header>

            {/* Spacer taaki fixed navbar ke neeche content na dabe */}
            <div className="h-16" />

            {/* Mobile Menu Drawer (sm se upar hidden) */}
            {menuOpen && (
                <div className="fixed inset-0 z-50 flex justify-end sm:hidden">
                    {/* Blurred Dark Backdrop */}
                    <div
                        onClick={() => setMenuOpen(false)}
                        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
                    />

                    {/* Slide Panel */}
                    <div className="relative z-10 flex h-full w-64 flex-col border-l border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-6 shadow-2xl shadow-indigo-500/10">
                        <div className="mb-8 flex items-center justify-between border-b border-slate-800 pb-4">
                            <span className="text-base font-semibold text-gray-100">Skill Swop</span>
                            <button
                                type="button"
                                aria-label="Close menu"
                                onClick={() => setMenuOpen(false)}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-800 text-gray-400 transition hover:bg-slate-800 hover:text-white"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="flex flex-col gap-3">
                            <ul className='flex flex-col items-center gap-2.5 mb-2'>
                                <li className='text-gray-400 text-sm hover:text-gray-200 hover:cursor-pointer' onClick={() => handleNavigate('/myswap')}>Myswap</li>
                                <li className='text-gray-400 text-sm hover:text-gray-200 hover:cursor-pointer' onClick={() => handleNavigate('/profile')}>Profile</li>
                                <li className='text-gray-400 text-sm hover:text-gray-200 hover:cursor-pointer' onClick={() => handleNavigate('/about')}>About us</li>
                            </ul>


                            {!user ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => handleNavigate("/login")}
                                        className="w-full cursor-pointer rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-gray-200 transition hover:border-indigo-500 hover:bg-slate-800 hover:text-white"
                                    >
                                        Login
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleNavigate("/register")}
                                        className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:from-indigo-500 hover:to-purple-500 active:scale-95"
                                    >
                                        Sign Up
                                    </button>
                                </>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-500/20"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Logout
                                </button>
                            )}

                        </div>
                    </div>
                </div>
            )}



        </>
    );
};

export default Navbar;