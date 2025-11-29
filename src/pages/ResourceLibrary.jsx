import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mic, Bookmark, Download, Star, Video, FileText, BarChart2, BookOpen, Wind, Droplets, Tractor, Scroll, Microscope, MoreHorizontal } from 'lucide-react';
import { faker } from '@faker-js/faker';

const ResourceLibrary = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filterChips = ['Beginner-Friendly', 'Government', 'Research-Based', 'Expert-Reviewed', 'Premium'];
  const categories = [
    { id: 'all', name: 'All', icon: <MoreHorizontal size={20} /> },
    { id: 'soil', name: 'Soil Health', icon: <Droplets size={20} /> },
    { id: 'techniques', name: 'Farming Techniques', icon: <Tractor size={20} /> },
    { id: 'equipment', name: 'Equipment', icon: <Wind size={20} /> },
    { id: 'policies', name: 'Policies', icon: <Scroll size={20} /> },
    { id: 'crop', name: 'Crop Rotation', icon: <BookOpen size={20} /> },
    { id: 'research', name: 'Research', icon: <Microscope size={20} /> },
  ];

  const resources = Array.from({ length: 9 }, (_, index) => ({
    id: faker.string.uuid(),
    featured: index === 0,
    type: faker.helpers.arrayElement(['video', 'pdf', 'article']),
    title: faker.lorem.sentence({ min: 4, max: 7 }),
    description: faker.lorem.paragraph({ min: 1, max: 2 }),
    author: faker.person.fullName(),
    fileType: faker.helpers.arrayElement(['PDF', 'Video', 'Article']),
    duration: `${faker.number.int({ min: 5, max: 45 })} min`,
    size: `${faker.number.int({ min: 1, max: 25 })} MB`,
    publishDate: faker.date.past({ years: 2 }),
    rating: faker.number.float({ min: 3.5, max: 5, precision: 0.001 }),
    tags: faker.helpers.arrayElements(filterChips, { min: 1, max: 3 }),
    thumbnail: `https://picsum.photos/seed/${index}/400/225`,
  }));

  const getTypeIcon = (type) => {
    if (type === 'video') return <Video className="h-6 w-6 text-white" />;
    if (type === 'pdf') return <FileText className="h-6 w-6 text-white" />;
    return <BookOpen className="h-6 w-6 text-white" />;
  };

  const ResourceCard = ({ resource, isFeatured }) => (
    <motion.div
      whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      className={`bg-white rounded-xl shadow-subtle overflow-hidden transition-all duration-300 group ${isFeatured ? 'col-span-1 md:col-span-2' : ''}`}>
      <div className={`relative ${isFeatured ? 'h-64' : 'h-48'}`}>
        <img src={resource.thumbnail} alt={resource.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          {getTypeIcon(resource.type)}
        </div>
        <div className="absolute top-3 right-3 flex gap-2">
          {resource.tags.map(tag => (
            <span key={tag} className="bg-white bg-opacity-80 text-gray-800 text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm">{tag}</span>
          ))}
        </div>
        <button className="absolute bottom-3 right-3 bg-white bg-opacity-80 p-2 rounded-full backdrop-blur-sm hover:bg-opacity-100 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all">
          <Bookmark size={18} className="text-gray-700" />
        </button>
      </div>
      <div className="p-5">
        <h3 className={`font-bold text-gray-800 mb-2 ${isFeatured ? 'text-2xl' : 'text-lg'}`}>{resource.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{resource.description}</p>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <span>By {resource.author}</span>
          <span>{new Date(resource.publishDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} className={`${i < Math.round(resource.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" />)}
            <span className="text-sm font-semibold ml-1">{resource.rating.toFixed(1)}</span>
          </div>
          <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors flex items-center gap-2">
            <Download size={16} />
            <span>Download</span>
          </button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="bg-gray-50/50 font-sans">
      {/* Header */}
      <header className="relative py-24 text-center text-white bg-green-800">
        <div className="absolute inset-0 bg-cover bg-center opacity-10"
             style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1579525258356-ab3a42d22f6e?w=1920&h=1080&fit=crop)' }}></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold">Resource Library</h1>
          <p className="text-xl mt-4 max-w-2xl mx-auto">Discover comprehensive farming guides, government policies, research papers, and educational material.</p>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Smart Search UI */}
        <div className="bg-white rounded-full shadow-lg p-3 mb-10 flex items-center sticky top-4 z-20">
          <input
            type="text"
            placeholder="Search for resources... (e.g., 'soil testing')"
            className="w-full bg-transparent text-lg pl-4 pr-10 focus:outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="text-gray-400 hover:text-green-500"><Mic size={22} /></button>
          <div className="w-px h-8 bg-gray-200 mx-4"></div>
          <button className="bg-green-500 text-white rounded-full p-3 hover:bg-green-600 transition-colors"><Search size={22} /></button>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="flex gap-3 mb-6 items-center">
            <span className="font-semibold">Quick Filters:</span>
            {filterChips.map(chip => (
              <button key={chip} className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-gray-100 hover:border-gray-300 transition-colors">{chip}</button>
            ))}
          </div>
          <div className="flex justify-center gap-2 bg-gray-100 p-2 rounded-full">
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat.id ? 'bg-white text-green-700 shadow-md' : 'text-gray-600 hover:bg-white/50'}`}>
                {cat.icon}{cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Sorting Controls */}
        <div className="flex justify-end mb-6">
            <select className="border border-gray-300 rounded-md px-4 py-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Most Recent</option>
                <option>Most Downloaded</option>
                <option>Top Rated</option>
            </select>
        </div>
        
        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map(res => (
            <ResourceCard key={res.id} resource={res} isFeatured={res.featured} />
          ))}
        </div>

        {/* End-of-Page UX */}
        <div className="text-center mt-16">
          <button className="bg-white border-2 border-green-500 text-green-500 px-8 py-3 rounded-full font-semibold hover:bg-green-500 hover:text-white transition-all duration-300 transform hover:scale-105">
            Load More Resources
          </button>
          <p className="mt-6 text-gray-600">Can’t find what you need? <a href="#" className="text-green-600 font-semibold hover:underline">Request a resource.</a></p>
        </div>
      </main>
    </div>
  );
};

export default ResourceLibrary;
