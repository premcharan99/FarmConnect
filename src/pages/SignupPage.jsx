import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Sprout, ArrowRight } from 'lucide-react';
import { useUser } from '../context/UserContext';

const SignupPage = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: searchParams.get('role') || 'farmer'
  });
  const { login } = useUser();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    // Simulate signup and login
    const userData = {
      email: formData.email,
      name: formData.name,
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
        {/* Left Pane - Reversed for Signup */}
        <div className="flex flex-col justify-center items-center h-full bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="max-w-md w-full"
            >
                <div className="text-center mb-8 lg:hidden">
                    <Sprout className="mx-auto h-12 w-12 text-primary-600" />
                    <h2 className="mt-4 text-3xl font-bold text-gray-900">Create Account</h2>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-xl w-full">
                  <h2 className="text-3xl font-bold text-gray-900 text-center mb-1">Join FarmConnect</h2>
                  <p className="text-center text-gray-500 mb-8">Let's get you started on your journey.</p>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                          <label htmlFor="name" className="sr-only">Full Name</label>
                          <div className="relative">
                              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                              <input id="name" type="text" required
                                  className="pl-12 w-full py-3 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                  placeholder="Full Name"
                                  value={formData.name}
                                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              />
                          </div>
                      </div>

                      <div>
                          <label htmlFor="email" className="sr-only">Email Address</label>
                          <div className="relative">
                              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                              <input id="email" type="email" required
                                  className="pl-12 w-full py-3 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                  placeholder="Email Address"
                                  value={formData.email}
                                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              />
                          </div>
                      </div>

                      <div>
                          <label htmlFor="password" className="sr-only">Password</label>
                          <div className="relative">
                              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                              <input id="password" type="password" required
                                  className="pl-12 w-full py-3 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                  placeholder="Create a Password"
                                  value={formData.password}
                                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                              />
                          </div>
                      </div>

                      <div>
                          <label htmlFor="confirmPassword" className="sr-only">Confirm Password</label>
                          <div className="relative">
                              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                              <input id="confirmPassword" type="password" required
                                  className="pl-12 w-full py-3 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                  placeholder="Confirm Password"
                                  value={formData.confirmPassword}
                                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                              />
                          </div>
                      </div>

                      <div>
                          <label htmlFor="role" className="sr-only">Join as</label>
                          <select id="role"
                              className="w-full py-3 px-4 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                              value={formData.role}
                              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          >
                              <option value="farmer">I am a Farmer</option>
                              <option value="expert">I am an Agricultural Expert</option>
                          </select>
                      </div>

                      <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full flex justify-center items-center gap-2 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all font-semibold shadow-lg"
                      >
                          Create Account <ArrowRight size={20} />
                      </motion.button>
                  </form>
                  
                  <p className="mt-8 text-center text-sm text-gray-600">
                      Already have an account?{' '}
                      <Link to="/login" className="font-semibold text-green-600 hover:text-green-500 hover:underline">
                          Sign in
                      </Link>
                  </p>
                </div>
            </motion.div>
        </div>

        {/* Right Pane - Image */}
        <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1587201613593-e4a440314a5b?q=80&w=1974&auto=format&fit=crop)'}}></div>
            <div className="absolute inset-0 bg-green-900 bg-opacity-70"></div>
            <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-12">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
                    <Sprout className="h-16 w-16 text-white mx-auto mb-4" />
                    <h1 className="text-4xl font-bold mb-4">Join a Growing Community</h1>
                    <p className="text-lg max-w-md">Connect, learn, and grow with a network of passionate farmers and experts dedicated to sustainable agriculture.</p>
                </motion.div>
            </div>
        </div>
    </div>
  );
};

export default SignupPage;
