import React, { useState } from 'react';
import './Navbar.css';

const Navbar = ({ setShowLogin, auth, onLogout, onGetStarted }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <section className={`bg-gradient-to-b bg-gray-50 h-full ${isMenuOpen ? 'overflow-hidden' : ''}`}>
            <header className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-6 w-full">
                <a href="">
                    <h1 className="text-2xl font-bold text-gray-900">TaskFlow</h1>
                </a>
                <nav
                    className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:overflow-hidden items-center justify-center max-md:h-full transition-[width] max-md:bg-white/50 backdrop-blur flex-col md:flex-row flex gap-8 text-gray-900 text-sm font-normal ${isMenuOpen ? 'max-md:w-full' : 'max-md:w-0'}`}
                >
                    
                    <button onClick={toggleMenu} className="md:hidden text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                            strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </nav>
                <div className="hidden md:flex space-x-4">
                    <button
                        onClick={() => auth ? onGetStarted() : setShowLogin(true)}
                        className="text-indigo-600 bg-blue-100 px-5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-200 transition"
                    >
                        Get Started
                    </button>
                    {auth ? (
                        <button
                            onClick={onLogout}
                            className="bg-red-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-red-700 transition"
                        >
                            Logout
                        </button>
                    ) : null}
                </div>
                <button onClick={toggleMenu} className="md:hidden text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                        strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </header>
        </section>
    );
};

export default Navbar;
