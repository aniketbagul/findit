import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Tag, Calendar, User, MessageSquare, Send, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const ItemDetail = ({ user }) => {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [claimMessage, setClaimMessage] = useState('');
    const [claiming, setClaiming] = useState(false);

    const fetchItem = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/items/${id}`);
            if (res.data.success) {
                setItem(res.data.data);
            }
        } catch (err) {
            toast.error('Item not found');
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchItem();
    }, [id]);

    const handleClaim = async (e) => {
        e.preventDefault();
        if (!user) {
            toast.error('Please login to claim items');
            return;
        }
        setClaiming(true);
        try {
            const res = await api.post(`/items/${id}/claim`, { message: claimMessage });
            if (res.data.success) {
                toast.success('Claim request sent!');
                setClaimMessage('');
                fetchItem(); // Refresh item to show already requested
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to send claim request');
        }
        setClaiming(false);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!item) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold">Item not found</h2>
                <Link to="/" className="text-blue-500 mt-4 inline-block">Back to Home</Link>
            </div>
        );
    }

    const isOwner = user && item.owner._id === user.id;

    return (
        <div className="max-w-6xl mx-auto py-8">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} />
                <span>Back to Gallery</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Image Section */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <div className="glass rounded-3xl overflow-hidden aspect-square relative">
                        <img 
                            src={item.imageUrl.startsWith('http') ? item.imageUrl : `http://localhost:5000/${item.imageUrl}`} 
                            alt={item.title} 
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1590374585152-ca0e81943034?q=80&w=1000&auto=format&fit=crop'; }}
                        />
                        <div className={`absolute top-6 left-6 px-4 py-2 rounded-full text-sm font-bold border backdrop-blur-xl ${
                            item.status === 'Lost' ? 'bg-red-500/20 text-red-500 border-red-500/30' :
                            item.status === 'Found' ? 'bg-green-500/20 text-green-500 border-green-500/30' :
                            'bg-blue-500/20 text-blue-500 border-blue-500/30'
                        }`}>
                            {item.status}
                        </div>
                    </div>
                </motion.div>

                {/* Info Section */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h1 className="text-4xl font-black text-white leading-tight">{item.title}</h1>
                        <div className="flex flex-wrap gap-4">
                            <span className="flex items-center gap-2 px-3 py-1 glass rounded-full text-sm text-gray-300">
                                <Tag size={16} className="text-blue-400" />
                                {item.category}
                            </span>
                            <span className="flex items-center gap-2 px-3 py-1 glass rounded-full text-sm text-gray-300">
                                <Calendar size={16} className="text-purple-400" />
                                {new Date(item.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                    </div>

                    <div className="glass p-6 rounded-2xl space-y-4">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <MapPin size={20} className="text-red-400" />
                            Location Details
                        </h3>
                        <p className="text-gray-400 leading-relaxed">{item.location}</p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white">Full Description</h3>
                        <p className="text-gray-400 leading-relaxed text-lg">{item.description}</p>
                    </div>

                    <hr className="border-white/5" />

                    {/* Owner Info */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                                <User size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Reported by</p>
                                <p className="text-white font-bold text-lg">{item.owner.name}</p>
                            </div>
                        </div>
                    </div>

                    {/* Action Section */}
                    <div className="pt-6">
                        {isOwner ? (
                            <div className="p-6 glass border-blue-500/20 rounded-2xl text-center">
                                <p className="text-blue-400 font-medium">This is your post</p>
                                <Link to="/dashboard" className="text-gray-400 hover:text-white text-sm mt-1 block transition-colors">
                                    Manage report in dashboard
                                </Link>
                            </div>
                        ) : item.status === 'Claimed' ? (
                            <div className="p-6 glass border-green-500/20 rounded-2xl text-center">
                                <p className="text-green-500 font-bold text-lg">Already Claimed</p>
                                <p className="text-gray-500 text-sm mt-1">This item has been successfully returned.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleClaim} className="space-y-4">
                                <div className="relative">
                                    <MessageSquare size={20} className="absolute left-4 top-4 text-gray-500" />
                                    <textarea
                                        placeholder="Add a message for the owner (e.g. proof of ownership)..."
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl min-h-[120px]"
                                        value={claimMessage}
                                        onChange={(e) => setClaimMessage(e.target.value)}
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={claiming}
                                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-blue-500/20 disabled:opacity-50"
                                >
                                    {claiming ? 'Sending...' : (
                                        <>
                                            Submit Claim Request <Send size={20} />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ItemDetail;
