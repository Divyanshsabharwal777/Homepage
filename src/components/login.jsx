import React, { useRef } from "react";

const Login = ({setIsLogged}) => {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleLogin = (e) => {
    e.preventDefault();
    
    
    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    if (!email || !password) {
      alert("Enter Details before submitting the form!");
      return;
    }

    if (email === "divyansh@gmail.com" && password === "divyansh") {
      alert("login success!");
      setIsLogged(true)
    } else {
      alert("Invalid email or password!");
      setIsLogged(false)
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl text-center font-bold text-white mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-400 text-sm text-center">
              Enter your credentials to continue
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-200 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                ref={emailRef}
                placeholder="name@example.com"
                className="w-full px-4 py-3 bg-gray-700/50 border-2 border-gray-600 rounded-lg text-white placeholder:text-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all"
              />
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-200"
                >
                  Password
                </label>
                <a
                  href="#"
                  className="text-sm text-indigo-400 hover:text-indigo-300 transition"
                >
                  Forgot?
                </a>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="••••••••"
                ref={passwordRef}
                className="w-full px-4 py-3 bg-gray-700 border-2 border-gray-600 rounded-lg text-white placeholder:text-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all"
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                id="remember"
                name="remember"
                className="w-5 h-5 bg-gray-700 border-2 border-gray-600 rounded cursor-pointer accent-indigo-500 transition hover:border-indigo-500"
              />
              <label
                htmlFor="remember"
                className="text-sm text-gray-300 cursor-pointer select-none"
              >
                Keep me signed in
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 active:scale-95 transition-all duration-200"
            >
              Sign In
            </button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-gray-400 text-sm">
            Don't have an account?{" "}
            <a
              href="#"
              className="text-indigo-400 hover:text-indigo-300 font-medium transition"
            >
              Create one
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
