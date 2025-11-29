
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, BookOpen, MessageCircle, Wind, Sun, TestTube, LineChart, ArrowRight, Leaf, Wifi, Droplets, Star, MapPin, Apple, Play } from 'lucide-react';

const StatCounter = ({ value }) => {
    // For simplicity, we're not using a complex count-up animation library here.
    // In a real app, you might use 'react-countup'.
    return <span className="text-4xl md:text-5xl font-bold text-white">{value}</span>;
};

const LandingPage = () => {
    const fadeIn = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8, ease: 'easeOut' }};
    const cardHover = { hover: { y: -8, scale: 1.03, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }, transition: { type: 'spring', stiffness: 300 }};

    return (
        <div className="bg-off-white text-gray-800 font-sans leading-relaxed">

            {/* Hero Section */}
            <section className="relative h-[95vh] min-h-[750px] flex items-center text-white overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974&auto=format&fit=crop)', filter: 'brightness(0.7)' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
                    <motion.h1 {...fadeIn} className="text-5xl md:text-7xl font-bold mb-4 text-shadow-lg" style={{ fontFamily: 'serif' }}>
                        Empowering Agriculture Together
                    </motion.h1>
                    <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="text-lg md:text-xl max-w-3xl mx-auto mb-10 text-gray-200">
                        Welcome to FarmConnect, the digital ecosystem where farmers, experts, and technology converge to create a sustainable and prosperous future for agriculture.
                    </motion.p>
                    <motion.div {...fadeIn} transition={{ delay: 0.4 }} className="flex flex-wrap justify-center gap-4">
                        <Link to="/signup?role=farmer" className="bg-[#4CAF50] hover:bg-green-600 px-8 py-3 rounded-full text-lg font-semibold transition-transform transform hover:scale-105 shadow-xl">Join as Farmer</Link>
                        <Link to="/signup?role=expert" className="bg-yellow-500 hover:bg-yellow-600 px-8 py-3 rounded-full text-lg font-semibold transition-transform transform hover:scale-105 shadow-xl">Join as Expert</Link>
                        <Link to="/explore" className="border-2 border-white hover:bg-white hover:text-green-600 px-8 py-3 rounded-full text-lg font-semibold transition-colors">Explore Content</Link>
                    </motion.div>
                </div>

                {/* Floating Icons */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute bottom-20 left-10 text-white/70"><Leaf size={30} /></motion.div>
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }} className="absolute top-40 right-1/4 text-white/70"><Droplets size={25} /></motion.div>
                <motion.div animate={{ rotate: [0, 5, 0, -5, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute bottom-1/3 right-20 text-white/70"><Wifi size={28} /></motion.div>
            </section>
            
            {/* Stat Highlight Bar */}
            <section className="bg-gradient-to-r from-green-700 to-green-800 py-12">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-4">
                    <div className="p-4 flex flex-col items-center">
                        <StatCounter value="20,000+" />
                        <p className="text-green-200 mt-2">Farmers Connected</p>
                    </div>
                    <div className="p-4 flex flex-col items-center">
                        <StatCounter value="500+" />
                        <p className="text-green-200 mt-2">Verified Experts</p>
                    </div>
                    <div className="p-4 flex flex-col items-center">
                        <StatCounter value="2,500+" />
                        <p className="text-green-200 mt-2">Guides & Resources</p>
                    </div>
                    <div className="p-4 flex flex-col items-center">
                        <StatCounter value="12+" />
                        <p className="text-green-200 mt-2">Regions Served</p>
                    </div>
                </div>
            </section>

            {/* Why Choose FarmConnect? */}
            <section className="py-24 px-4 bg-white">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold">Why Choose FarmConnect?</h2>
                </div>
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
                    <motion.div {...fadeIn} {...cardHover} className="text-center p-8 bg-gray-50 rounded-2xl shadow-sm">
                        <Users className="h-14 w-14 text-[#4CAF50] mx-auto mb-5"/>
                        <h3 className="text-2xl font-semibold mb-3">Expert Guidance</h3>
                        <p className="text-gray-600">Instantly connect with top-tier agriculture consultants for actionable, personalized advice.</p>
                    </motion.div>
                    <motion.div {...fadeIn} {...cardHover} transition={{ delay: 0.2 }} className="text-center p-8 bg-gray-50 rounded-2xl shadow-sm">
                        <BookOpen className="h-14 w-14 text-[#4CAF50] mx-auto mb-5"/>
                        <h3 className="text-2xl font-semibold mb-3">Rich Resources</h3>
                        <p className="text-gray-600">Access a vast, curated library of research, guides, and best practices to stay ahead.</p>
                    </motion.div>
                    <motion.div {...fadeIn} {...cardHover} transition={{ delay: 0.4 }} className="text-center p-8 bg-gray-50 rounded-2xl shadow-sm">
                        <MessageCircle className="h-14 w-14 text-[#4CAF50] mx-auto mb-5"/>
                        <h3 className="text-2xl font-semibold mb-3">Community Support</h3>
                        <p className="text-gray-600">Join a vibrant network of peers to share knowledge, experiences, and support.</p>
                    </motion.div>
                </div>
            </section>

            {/* Tools & Services Overview */}
            <section className="bg-gray-50 py-24 px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold">A Suite of Smart Tools</h2>
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Leverage cutting-edge technology to make informed, data-driven decisions for your farm.</p>
                </div>
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
                    {[{icon: <Wind size={32}/>, name: 'Crop Advisory'}, {icon: <Sun size={32}/>, name: 'Weather Forecast'}, {icon: <TestTube size={32}/>, name: 'Soil Analysis'}, {icon: <LineChart size={32}/>, name: 'Market Prices'}, {icon: <BookOpen size={32}/>, name: 'Training Courses'}].map((tool, i) => (
                        <motion.div key={i} {...fadeIn} transition={{delay: i * 0.1}} className="flex flex-col items-center p-4 group">
                            <div className="bg-white p-6 rounded-full shadow-md mb-4 group-hover:bg-[#4CAF50] group-hover:text-white transition-all duration-300">
                                {tool.icon}
                            </div>
                            <p className="font-semibold">{tool.name}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
            
            {/* Success Stories Carousel */}
            <section className="py-24 px-4 bg-white">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold">Success Stories from Our Community</h2>
                </div>
                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">
                    {/* Story 1 */}
                    <motion.div {...fadeIn} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col md:flex-row items-center gap-6">
                        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Rajesh Kumar" className="w-24 h-24 rounded-full flex-shrink-0" />
                        <div>
                            <div className="flex items-center mb-2">{[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-yellow-400 fill-current"/>)}</div>
                            <p className="text-gray-600 text-lg italic mb-3">"Yield increased by 24% in 6 months! The soil advice was a game-changer."</p>
                            <p className="font-bold text-lg text-right">- Rajesh Kumar, <span className="text-gray-500 font-medium">Punjab</span></p>
                        </div>
                    </motion.div>
                    {/* Story 2 */}
                    <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col md:flex-row items-center gap-6">
                        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Anjali Sharma" className="w-24 h-24 rounded-full flex-shrink-0" />
                        <div>
                             <div className="flex items-center mb-2">{[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-yellow-400 fill-current"/>)}</div>
                            <p className="text-gray-600 text-lg italic mb-3">"The community is amazing. I've learned so much from other farmers and feel truly supported."</p>
                            <p className="font-bold text-lg text-right">- Anjali Sharma, <span className="text-gray-500 font-medium">Maharashtra</span></p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Interactive Map */}
            <section className="py-24 px-4 bg-gray-50">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold">Connecting Farms Across the Nation</h2>
                </div>
                <div className="max-w-7xl mx-auto h-[500px] bg-gray-300 rounded-2xl shadow-lg relative bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1563813950653-962d38515357?q=80&w=2070&auto=format&fit=crop)'}}>
                    <div className="absolute inset-0 bg-black/30 rounded-2xl"></div>
                    <MapPin className="absolute text-yellow-400" style={{top: '40%', left: '30%'}}/>
                    <MapPin className="absolute text-yellow-400" style={{top: '55%', left: '70%'}}/>
                    <MapPin className="absolute text-yellow-400" style={{top: '20%', left: '50%'}}/>
                </div>
            </section>
            
            {/* Mid-Page CTA Banner */}
            <section className="bg-green-700 text-white py-20 bg-cover" style={{backgroundImage: 'url(/assets/leaves-bg.png)'}}>
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-4xl font-bold mb-4">Join the movement. Shape the future of sustainable farming.</h2>
                    <Link to="/signup" className="mt-6 inline-block bg-white text-[#4CAF50] px-10 py-4 rounded-full text-xl font-semibold transition-transform transform hover:scale-105 shadow-2xl">
                        Get Started Today
                    </Link>
                </div>
            </section>

            {/* Newsletter & Footer */}
            <footer className="bg-gray-800 text-white">
                <div className="max-w-7xl mx-auto pt-20 pb-12 px-4">
                    {/* Newsletter Card */}
                    <div className="bg-gray-700/80 p-10 rounded-2xl mb-16 text-center max-w-4xl mx-auto">
                         <h3 className="text-3xl font-bold mb-3">Get free tips, market updates, and expert guidance.</h3>
                         <p className="text-gray-300 mb-6">Subscribe to our newsletter for the latest insights delivered weekly to your inbox.</p>
                        <form className="flex justify-center">
                          <input type="email" placeholder="Enter your email" className="w-full max-w-sm px-4 py-3 text-gray-900 rounded-l-md focus:outline-none focus:ring-2 focus:ring-green-500"/>
                          <button type="submit" className="bg-[#4CAF50] hover:bg-green-600 px-6 py-3 rounded-r-md"><ArrowRight/></button>
                        </form>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                        {/* About */}
                        <div className="md:col-span-2">
                            <h3 className="text-2xl font-bold mb-4" style={{fontFamily: 'serif'}}>FarmConnect</h3>
                            <p className="text-gray-400 pr-10">A digital platform dedicated to empowering the global farming community through technology, shared knowledge, and expert guidance.</p>
                        </div>
                        {/* Links */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                            <ul className="text-gray-400 space-y-2">
                                {['Explore', 'Experts', 'Community', 'About Us'].map(link => <li><Link to="#" className="hover:text-white">{link}</Link></li>)}
                            </ul>
                        </div>
                        {/* Legal */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Legal</h3>
                            <ul className="text-gray-400 space-y-2">
                                {['Privacy Policy', 'Terms of Service', 'Contact'].map(link => <li><Link to="#" className="hover:text-white">{link}</Link></li>)}
                            </ul>
                        </div>
                        {/* App Download */}
                        <div>
                             <h3 className="text-lg font-semibold mb-4">Download App</h3>
                             <div className="flex flex-col space-y-3">
                                <button className="flex items-center bg-gray-700 hover:bg-gray-600 p-3 rounded-md transition-colors"><Apple className="mr-3" /> <div><p className="text-xs">Download on the</p><p className="font-semibold">App Store</p></div></button>
                                <button className="flex items-center bg-gray-700 hover:bg-gray-600 p-3 rounded-md transition-colors"><Play className="mr-3" /> <div><p className="text-xs">GET IT ON</p><p className="font-semibold">Google Play</p></div></button>
                             </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 py-6 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} FarmConnect. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
