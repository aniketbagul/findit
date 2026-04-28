import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Tag, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const ItemCard = ({ item }) => {
    const statusColors = {
        Lost: 'bg-red-500/20 text-red-400 border-red-500/30',
        Found: 'bg-green-500/20 text-green-400 border-green-500/30',
        Claimed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="group glass p-4 rounded-2xl transition-all glass-hover"
        >
            <div className="relative aspect-square mb-4 overflow-hidden rounded-xl">
                <img
                    src={item.imageUrl.startsWith('http') ? item.imageUrl : `http://localhost:5000/${item.imageUrl}`}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1590374585152-ca0e81943034?q=80&w=1000&auto=format&fit=crop'; }}
                />
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${statusColors[item.status]}`}>
                    {item.status}
                </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-blue-400 transition-colors">
                {item.title}
            </h3>

            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <MapPin size={16} />
                    <span className="line-clamp-1">{item.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Tag size={16} />
                    <span>{item.category}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar size={16} />
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
            </div>

            <Link
                to={`/item/${item._id}`}
                className="block w-full py-2 text-center rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-blue-600 hover:border-blue-500 transition-all"
            >
                View Details
            </Link>
        </motion.div>
    );
};

export default ItemCard;
