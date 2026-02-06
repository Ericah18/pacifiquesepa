import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [visitors, setVisitors] = useState(0);
  const [messages, setMessages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if admin is logged in
    const logged = localStorage.getItem('adminLogged');
    const username = localStorage.getItem('adminUsername');

    if (logged && username) {
      setIsLoggedIn(true);
      setAdminUsername(username);
      // Load initial data
      loadDashboardData();
    } else {
      navigate('/admin/login');
    }
  }, [navigate]);

  const loadDashboardData = () => {
    // Simulate loading data from storage
    const storedVisitors = localStorage.getItem('siteVisitors');
    if (storedVisitors) {
      setVisitors(parseInt(storedVisitors));
    } else {
      setVisitors(Math.floor(Math.random() * 5000) + 1000);
    }

    const storedMessages = localStorage.getItem('contactMessages');
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLogged');
    localStorage.removeItem('adminUsername');
    navigate('/admin/login');
  };

  const handleDeleteMessage = (index) => {
    const newMessages = messages.filter((_, i) => i !== index);
    setMessages(newMessages);
    localStorage.setItem('contactMessages', JSON.stringify(newMessages));
  };

  const handleClearAllMessages = () => {
    if (window.confirm('Are you sure you want to delete all messages?')) {
      setMessages([]);
      localStorage.removeItem('contactMessages');
    }
  };

  if (!isLoggedIn) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">ABC Company Admin</h1>
              <p className="text-blue-100">Welcome, {adminUsername}!</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 border-b">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'dashboard'
                ? 'border-b-4 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'messages'
                ? 'border-b-4 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Messages ({messages.length})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-6 py-3 font-semibold transition ${
              activeTab === 'settings'
                ? 'border-b-4 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Settings
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h2>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wide">
                  Site Visitors
                </h3>
                <p className="text-4xl font-bold text-blue-600 mt-2">{visitors.toLocaleString()}</p>
                <p className="text-gray-500 text-sm mt-2">Total visits</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wide">
                  Contact Messages
                </h3>
                <p className="text-4xl font-bold text-green-600 mt-2">{messages.length}</p>
                <p className="text-gray-500 text-sm mt-2">Unread messages</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wide">
                  Active Pages
                </h3>
                <p className="text-4xl font-bold text-purple-600 mt-2">5</p>
                <p className="text-gray-500 text-sm mt-2">Published pages</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Site Overview</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Home Page Visits</span>
                    <span className="text-gray-600">45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Services Page Visits</span>
                    <span className="text-gray-600">30%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Contact Form Usage</span>
                    <span className="text-gray-600">25%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Contact Messages</h2>
              {messages.length > 0 && (
                <button
                  onClick={handleClearAllMessages}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition"
                >
                  Clear All
                </button>
              )}
            </div>

            {messages.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-600 text-lg">No messages yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg, idx) => (
                  <div key={idx} className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{msg.name}</h3>
                        <p className="text-gray-600">{msg.email}</p>
                        {msg.phone && <p className="text-gray-600">{msg.phone}</p>}
                      </div>
                      <button
                        onClick={() => handleDeleteMessage(idx)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-semibold transition"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="text-gray-700">{msg.message}</p>
                    <p className="text-gray-500 text-sm mt-4">
                      {msg.date || new Date().toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Settings</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Admin Settings */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Admin Settings</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Current Username
                    </label>
                    <input
                      type="text"
                      value={adminUsername}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Change Password
                    </label>
                    <input
                      type="password"
                      placeholder="New password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <button
                    type="button"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
                  >
                    Update Settings
                  </button>
                </form>
              </div>

              {/* Site Settings */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Site Settings</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Company Email
                    </label>
                    <input
                      type="email"
                      defaultValue="info@abccompany.com"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Company Phone
                    </label>
                    <input
                      type="tel"
                      defaultValue="+250 XXX XXX XXX"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <button
                    type="button"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mt-8">
              <h3 className="text-xl font-bold text-red-600 mb-4">Danger Zone</h3>
              <p className="text-gray-700 mb-4">
                Logout or reset admin settings. These actions cannot be undone.
              </p>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
