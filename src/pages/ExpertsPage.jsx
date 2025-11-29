import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mic, Star, Award, ShieldCheck, MapPin, MessageSquare, Phone, Leaf, Droplets, Microscope, BrainCircuit, Tractor, Scroll, Briefcase } from 'lucide-react';

const ExpertsPage = () => {
  const specializations = [
    { name: 'Soil Science', icon: <Microscope size={20} /> },
    { name: 'Irrigation', icon: <Droplets size={20} /> },
    { name: 'Plant Disease', icon: <Leaf size={20} /> },
    { name: 'Organic Farming', icon: <Leaf size={20} /> },
    { name: 'Livestock', icon: <Briefcase size={20} /> },
    { name: 'Govt. Schemes', icon: <Scroll size={20} /> },
    { name: 'Fertilizers', icon: <Droplets size={20} /> },
    { name: 'Smart Farming', icon: <BrainCircuit size={20} /> },
  ];

  const experts = [
  {
    id: 1,
    featured: true,
    name: 'Dr. Alisha Verma',
    title: 'Lead Agronomist & Soil Specialist',
    rating: 4.9,
    reviews: 182,
    experience: '15 years',
    location: 'Pune, Maharashtra',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    services: ['1-on-1 Video Call', 'Soil Analysis', 'Farm Visit', 'Crop Planning', 'Nutrient Management'],
    badges: ['Top Expert', 'Verified'],
    availability: 'Available Today',
    bio: 'Dr. Alisha Verma is a leading expert in soil science with over 15 years of experience helping farmers optimize their soil health for maximum yield and sustainability. She specializes in organic farming practices and advanced nutrient management.'
  },
  {
    id: 2,
    featured: false,
    name: 'Ravi Kumar',
    title: 'Irrigation Systems Consultant',
    rating: 4.8,
    reviews: 125,
    experience: '12 years',
    location: 'Jaipur, Rajasthan',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
    services: ['Video Call', 'System Design', 'Water Management'],
    badges: ['Verified'],
    availability: 'Available Tomorrow'
  },
  {
    id: 3,
    featured: false,
    name: 'Priya Patel',
    title: 'Plant Pathologist',
    rating: 4.7,
    reviews: 98,
    experience: '8 years',
    location: 'Bengaluru, Karnataka',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    services: ['Disease Diagnosis', 'Pest Control', 'Lab Analysis'],
    badges: ['Verified'],
    availability: 'Available Today'
  },
  {
    id: 4,
    featured: false,
    name: 'Amit Singh',
    title: 'Livestock & Dairy Expert',
    rating: 4.8,
    reviews: 150,
    experience: '18 years',
    location: 'Hisar, Haryana',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    services: ['Breeding Advice', 'Feed Management', 'Health Checkups'],
    badges: ['Top Expert', 'Verified'],
    availability: 'Full for 3 days'
  },
  {
    id: 5,
    featured: false,
    name: 'Sunita Williams',
    title: 'Smart Farming Technologist',
    rating: 4.9,
    reviews: 210,
    experience: '10 years',
    location: 'Hyderabad, Telangana',
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
    services: ['Drone Integration', 'Sensor Setup', 'Data Analysis'],
    badges: ['Verified'],
    availability: 'Available Today'
  },
    {
    id: 6,
    featured: false,
    name: 'Arjun Reddy',
    title: 'Government Schemes Advisor',
    rating: 4.6,
    reviews: 85,
    experience: '20 years',
    location: 'New Delhi, Delhi',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    services: ['Subsidy Guidance', 'Loan Applications', 'Policy Updates'],
    badges: ['Verified'],
    availability: 'Available Today'
  },
  {
    id: 7,
    featured: false,
    name: 'Kavita Desai',
    title: 'Organic Farming Guru',
    rating: 4.9,
    reviews: 195,
    experience: '14 years',
    location: 'Indore, Madhya Pradesh',
    image: 'https://randomuser.me/api/portraits/women/55.jpg',
    services: ['Certification Help', 'Composting', 'Bio-fertilizers'],
    badges: ['Top Expert', 'Verified'],
    availability: 'Available Tomorrow'
  }
];

  const ExpertCard = ({ expert, isFeatured }) => (
    <motion.div
      whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      className={`bg-white rounded-xl shadow-subtle overflow-hidden transition-all duration-300 group ${isFeatured ? 'md:col-span-2 md:grid md:grid-cols-2' : ''}`}>
        <div className={`relative ${isFeatured ? 'h-full' : 'h-48'}`}>
            <img src={expert.image} alt={expert.name} className="w-full h-full object-cover" />
            <div className="absolute top-3 right-3 flex gap-2">
                {expert.badges.map(badge => (
                    <span key={badge} className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                        {badge === 'Top Expert' ? <Award size={14}/> : <ShieldCheck size={14}/>}
                        {badge}
                    </span>
                ))}
            </div>
             <div className="absolute bottom-3 left-3 bg-white/80 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                {expert.availability}
            </div>
        </div>
      <div className="p-6 flex flex-col">
        <h3 className={`font-bold text-gray-800 ${isFeatured ? 'text-3xl' : 'text-xl'}`}>{expert.name}</h3>
        <p className={`text-gray-600 text-sm mb-3 ${isFeatured ? 'text-base' : ''}`}>{expert.title}</p>
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 text-yellow-500">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
          </div>
          <span className="text-sm font-semibold">{expert.rating}</span>
          <span className="text-sm text-gray-500">({expert.reviews} reviews)</span>
        </div>
        {isFeatured && <p className="text-gray-600 mb-4 text-sm leading-relaxed">{expert.bio}</p>}
        <div className="flex items-center text-sm text-gray-500 mb-4 gap-2">
            <MapPin size={16}/>
            <span>{expert.location}</span>
        </div>
        {isFeatured && (
            <div className="mb-5">
                <h4 className="font-semibold mb-2">Services:</h4>
                <div className="flex flex-wrap gap-2">
                    {expert.services.map(service => <span key={service} className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">{service}</span>)}
                </div>
            </div>
        )}
        <div className={`mt-auto flex ${isFeatured ? 'gap-4' : 'gap-2'}`}>
            <button className="flex-1 bg-green-500 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                <MessageSquare size={16} />
                <span>{isFeatured ? 'Schedule a Call' : 'Chat'}</span>
            </button>
            <button className="flex-1 border-2 border-green-500 text-green-500 px-4 py-3 rounded-lg text-sm font-semibold hover:bg-green-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                <Phone size={16} />
                <span>{isFeatured ? 'View Profile' : 'Call'}</span>
            </button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="bg-gray-50/50 font-sans">
      <header className="relative py-28 text-center text-white bg-green-800">
        <div className="absolute inset-0 bg-cover bg-center opacity-10"
             style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&h=1080&fit=crop)' }}></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">Connect with Agricultural Experts</h1>
          <p className="text-xl mt-4 max-w-3xl mx-auto">Get personalized advice from top experts in the field to boost your farming success.</p>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-full shadow-lg p-3 mb-10 flex items-center sticky top-4 z-20">
          <input type="text" placeholder="Search by name, specialization, or location..." className="w-full bg-transparent text-lg pl-4 pr-10 focus:outline-none" />
          <button className="text-gray-400 hover:text-green-500"><Mic size={22} /></button>
          <div className="w-px h-8 bg-gray-200 mx-4"></div>
          <button className="bg-green-500 text-white rounded-full p-3 hover:bg-green-600 transition-colors"><Search size={22} /></button>
        </div>

        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {specializations.map(spec => (
              <button key={spec.name} className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all bg-white text-gray-600 hover:bg-gray-100 border border-gray-200 shadow-sm">
                {spec.icon}{spec.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experts.map(expert => (
            <ExpertCard key={expert.id} expert={expert} isFeatured={expert.featured} />
          ))}
        </div>

        <div className="text-center mt-20">
          <div className="bg-white rounded-xl shadow-lg p-12 inline-flex flex-col items-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Not Sure Who to Choose?</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">Take our quick quiz to find the perfect expert for your specific needs.</p>
            <button className="bg-green-500 text-white px-10 py-4 rounded-full font-semibold hover:bg-green-600 transition-colors transform hover:scale-105">
                Take Expert Match Quiz
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExpertsPage;
