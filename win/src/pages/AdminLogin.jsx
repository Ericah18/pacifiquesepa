import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple authentication (demo credentials)
    const validUsername = 'admin';
    const validPassword = 'admin123';

    if (credentials.username === validUsername && credentials.password === validPassword) {
      // Store login state
      localStorage.setItem('adminLogged', 'true');
      localStorage.setItem('adminUsername', credentials.username);
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password. Try: admin / admin123');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">ABC Admin</h1>
            <p className="text-gray-600">Administrator Panel Login</p>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
                placeholder="Enter your username"
              />
              <p className="text-xs text-gray-500 mt-1">Demo: admin</p>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
                placeholder="Enter your password"
              />
              <p className="text-xs text-gray-500 mt-1">Demo: admin123</p>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Login
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-gray-700 mb-2">Demo Credentials:</h3>
            <p className="text-sm text-gray-600">
              <strong>Username:</strong> admin
            </p>
            <p className="text-sm text-gray-600">
              <strong>Password:</strong> admin123
            </p>
          </div>

          <div className="mt-6 text-center">
            <a href="/" className="text-blue-600 hover:text-blue-700 font-medium">
              ← Back to Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
