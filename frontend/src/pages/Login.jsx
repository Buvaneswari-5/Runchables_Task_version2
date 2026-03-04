import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // If already logged in, go to home
  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  const handleGoogleLogin = () => {
    // Redirect browser to backend — passport handles the rest
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  const urlParams = new URLSearchParams(window.location.search);
  const error = urlParams.get("error");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-md">

       
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center">
          <h1 className="text-3xl font-bold text-white">Runchables Task</h1>
          <p className="text-white/80 mt-2 text-sm">
            Sign in to manage your messages
          </p>
        </div>

      
        <div className="p-8 flex flex-col items-center gap-6">

       
          {error && (
            <div className="w-full bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm text-center">
              Authentication failed. Please try again.
            </div>
          )}

      
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>

          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-800">Welcome back</h2>
            <p className="text-gray-500 text-sm mt-1">
              Use your Google account to continue
            </p>
          </div>

         
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 px-6 py-3 border border-gray-300 rounded-xl
              bg-white hover:bg-gray-50 text-gray-700 font-medium text-sm
              shadow-sm hover:shadow-md transition-all duration-200"
          >
         
            <svg className="w-5 h-5" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            Sign in with Google
          </button>

          <p className="text-xs text-gray-400 text-center">
            By signing in, you agree to our terms of service.
          </p>
        </div>
      </div>
    </div>
  );
}
