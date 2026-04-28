import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import api from '../services/api';
import ItemCard from '../components/ItemCard';
import { motion } from 'framer-motion';

const Home = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [status, setStatus] = useState('');

    const fetchItems = async () => {
        setLoading(true);
        try {
            const res = await api.get('/items', {
                params: { search, category, status }
            });
            setItems(res.data.data);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchItems();
        }, 500);
        return () => clearTimeout(timer);
    }, [search, category, status]);

    return (
        <div className="space-y-12 pb-20">
            {/* Hero Section */}
            <section className="text-center space-y-6 pt-12 pb-8">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-black tracking-tight"
                >
                    Lost Something? <br />
                    <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent neon-text">
                        Find It Easily.
                    </span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 text-lg max-w-2xl mx-auto"
                >
                    The smartest way to report and reclaim lost items. Simple, secure, and community-driven.
                </motion.p>

                {/* Search Bar */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="max-w-3xl mx-auto mt-10 p-2 glass rounded-3xl flex flex-col md:flex-row items-center gap-2"
                >
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search for items (e.g. Blue Wallet, iPhone...)"
                            className="w-full pl-12 pr-4 py-4 rounded-2xl"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </motion.div>
            </section>

            {/* Filters */}
            <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-2 glass px-4 py-2 rounded-full border border-white/10">
                    <Filter size={18} className="text-blue-400" />
                    <select 
                        className="bg-transparent border-none focus:ring-0 text-sm py-1"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Documents">Documents</option>
                        <option value="Bags">Bags</option>
                        <option value="Others">Others</option>
                    </select>
                </div>

                <div className="flex items-center gap-2 glass px-4 py-2 rounded-full border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                    <select 
                        className="bg-transparent border-none focus:ring-0 text-sm py-1"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="">Any Status</option>
                        <option value="Lost">Lost</option>
                        <option value="Found">Found</option>
                        <option value="Claimed">Claimed</option>
                    </select>
                </div>
            </div>

            {/* Item Grid */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                        <div key={i} className="aspect-[4/5] glass rounded-2xl animate-pulse"></div>
                    ))}
                </div>
            ) : items.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {items.map(item => (
                        <ItemCard key={item._id} item={item} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <div className="text-6xl mb-4">🔍</div>
                    <p className="text-gray-400 text-xl font-medium">No items found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Home;
