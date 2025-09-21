import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './component/navbar'
import Footer from './component/footer'

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "spc@2025";

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setError('');
      navigate('/admin-dashboard'); // Redirect to dashboard if correct
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex flex-1 items-center justify-center mt-20 w-screen px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold text-center mb-6 text-[#973030]">Admin Login</h2>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full border border-[#E878B4] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E878B4]"
                placeholder="Enter admin username"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full border border-[#E878B4] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E878B4]"
                placeholder="Enter password"
              />
            </div>
            {error && <div className="text-red-600 text-center">{error}</div>}
            <button
              type="submit"
              className="w-full bg-[#973030] text-white font-bold py-2 rounded hover:bg-[#E878B4] hover:text-[#973030] transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default AdminLogin;