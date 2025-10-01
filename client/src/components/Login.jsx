import { useState } from 'react';

export default function Login({ setShowLogin, setAuth }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const endpoint = isLogin ? '/api/login' : '/api/register';
        try {
            const response = await fetch(`http://localhost:3001${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            if (response.ok) {
                if (isLogin) {
                    localStorage.setItem('token', data.token);
                    setAuth(true);
                    setShowLogin(false);
                } else {
                    setError('Registration successful! Please sign in.');
                    setIsLogin(true);
                }
            } else {
                if (data.errors) {
                    const errorMsg = Object.values(data.errors).join(', ');
                    setError(errorMsg);
                } else {
                    setError(data.message || 'An error occurred');
                }
            }
        } catch (err) {
            setError('Network error');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4 relative">
                <button
                    onClick={() => setShowLogin(false)}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="Close" role="img">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                <div className="flex">
                    <div className="w-full hidden md:block">
                       
                    </div>
                    <div className="w-full flex flex-col items-center justify-center p-15">
                        <form onSubmit={handleSubmit} className="md:w-80 w-full pr-4 flex flex-col items-center justify-center">
                            <h2 className="text-3xl text-gray-900 font-medium">{isLogin ? 'Sign in' : 'Sign up'}</h2>
                            <p className="text-sm text-gray-500/90 mt-3">
                                {isLogin ? 'Welcome back! Please sign in to continue' : 'Create your account to get started'}
                            </p>
                            {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
                            {/* Google login button is disabled until implemented */}
                            <button
                                type="button"
                                className="w-full mt-6 bg-gray-500/10 flex items-center justify-center h-12 rounded-full opacity-50 cursor-not-allowed"
                                disabled
                                title="Google login not implemented"
                            >
                                <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleLogo.svg" alt="googleLogo" />
                            </button>
                            <div className="flex items-center gap-4 w-full my-5">
                                <div className="w-full h-px bg-gray-300/90"></div>
                                <p className="w-full text-nowrap text-sm text-gray-500/90">or {isLogin ? 'sign in' : 'sign up'} with email</p>
                                <div className="w-full h-px bg-gray-300/90"></div>
                            </div>
                            <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                                <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                                </svg>
                                <input
                                    type="email"
                                    placeholder="Email id"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                                    required
                                />
                            </div>
                            <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                                <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                                </svg>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                                    required
                                />
                            </div>
                            {isLogin && (
                                <div className="w-full flex items-center justify-between mt-8 text-gray-500/80">
                                    <div className="flex items-center gap-2">
                                        <input className="h-5" type="checkbox" id="rememberMe" />
                                        <label className="text-sm" htmlFor="rememberMe">Remember me</label>
                                    </div>
                                    <a className="text-sm underline" href="#">Forgot password?</a>
                                </div>
                            )}
                            <button type="submit" className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity">
                                {isLogin ? 'Login' : 'Sign up'}
                            </button>
                            <p className="text-gray-500/90 text-sm mt-4">
                                {isLogin ? 'Don’t have an account?' : 'Already have an account?'}
                                <button
                                    type="button"
                                    onClick={() => setIsLogin(!isLogin)}
                                    className="text-indigo-400 hover:underline ml-1"
                                >
                                    {isLogin ? 'Sign up' : 'Sign in'}
                                </button>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
