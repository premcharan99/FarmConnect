import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Sprout, ArrowRight } from 'lucide-react';
import { useUser } from '../context/UserContext';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'farmer'
  });
  const { login } = useUser();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    const userData = {
      email: formData.email,
      name: formData.email.split('@')[0],
      id: Date.now()
    };
    login(userData, formData.role);
    
    // Redirect based on role
    switch (formData.role) {
      case 'farmer':
        navigate('/farmer-dashboard');
        break;
      case 'expert':
        navigate('/expert-dashboard');
        break;
      case 'admin':
        navigate('/admin-dashboard');
        break;
      default:
        navigate('/');
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
        {/* Left Pane */}
        <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1627920518210-9135dd73c885?q=80&w=1974&auto=format&fit=crop)'}}></div>
            <div className="absolute inset-0 bg-green-900 bg-opacity-70"></div>
            <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-12">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
                    <Sprout className="h-16 w-16 text-white mx-auto mb-4" />
                    <h1 className="text-4xl font-bold mb-4">Welcome Back to FarmConnect</h1>
                    <p className="text-lg max-w-md">Your partner in modern agriculture. Let's get back to growing together.</p>
                </motion.div>
            </div>
        </div>

        {/* Right Pane */}
        <div className="flex flex-col justify-center items-center h-full bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="max-w-md w-full"
            >
                <div className="text-center mb-8 lg:hidden">
                    <Sprout className="mx-auto h-12 w-12 text-primary-600" />
                    <h2 className="mt-4 text-3xl font-bold text-gray-900">Sign in</h2>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-xl w-full">
                  <h2 className="text-3xl font-bold text-gray-900 text-center mb-1">Welcome Back</h2>
                  <p className="text-center text-gray-500 mb-8">Please enter your details to sign in.</p>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 sr-only">Email Address</label>
                          <div className="relative">
                              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                              <input
                                  id="email"
                                  type="email"
                                  required
                                  className="pl-12 w-full py-3 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                  placeholder="Email Address"
                                  value={formData.email}
                                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              />
                          </div>
                      </div>

                      <div>
                          <label htmlFor="password" className="block text-sm font-medium text-gray-700 sr-only">Password</label>
                          <div className="relative">
                              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                              <input
                                  id="password"
                                  type="password"
                                  required
                                  className="pl-12 w-full py-3 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                  placeholder="Password"
                                  value={formData.password}
                                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                              />
                          </div>
                      </div>

                      <div>
                          <label htmlFor="role" className="block text-sm font-medium text-gray-700 sr-only">Login as</label>
                          <select
                              id="role"
                              className="w-full py-3 px-4 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                              value={formData.role}
                              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          >
                              <option value="farmer">Login as a Farmer</option>
                              <option value="expert">Login as an Agricultural Expert</option>
                              <option value="admin">Login as an Administrator</option>
                          </select>
                      </div>

                      <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full flex justify-center items-center gap-2 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all font-semibold shadow-lg"
                      >
                          Sign In <ArrowRight size={20} />
                      </motion.button>
                  </form>
                  
                  <p className="mt-8 text-center text-sm text-gray-600">
                      Don't have an account?{' '}
                      <Link to="/signup" className="font-semibold text-green-600 hover:text-green-500 hover:underline">
                          Sign up now
                      </Link>
                  </p>
                </div>
            </motion.div>
        </div>
    </div>
  );
};

export default LoginPage;
