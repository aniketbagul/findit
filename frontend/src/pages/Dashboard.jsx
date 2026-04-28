import React, { useState, useEffect } from 'react';
import { Package, CheckCircle, Clock, ExternalLink, Edit, Trash2, ChevronDown, ChevronUp, Check } from 'lucide-react';
import api from '../services/api';
import StatsCard from '../components/StatsCard';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({ total: 0, active: 0, claimed: 0 });
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedItem, setExpandedItem] = useState(null);

    const fetchDashboardData = async () => {
        try {
            const res = await api.get('/items/dashboard');
            if (res.data.success) {
                setStats(res.data.stats);
                setItems(res.data.items);
            }
        } catch (err) {
            toast.error('Failed to load dashboard data');
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) return;
        try {
            const res = await api.delete(`/items/${id}`);
            if (res.data.success) {
                toast.success('Post deleted successfully');
                fetchDashboardData();
            }
        } catch (err) {
            toast.error('Failed to delete post');
        }
    };

    const handleApproveClaim = async (itemId, claimerId) => {
        try {
            const res = await api.put(`/items/${itemId}/approve-claim`, { claimerId });
            if (res.data.success) {
                toast.success('Claim approved!');
                fetchDashboardData();
            }
        } catch (err) {
            toast.error('Failed to approve claim');
        }
    };

    const toggleExpand = (id) => {
        setExpandedItem(expandedItem === id ? null : id);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold text-white">Your Dashboard</h1>
                    <p className="text-gray-400 mt-1">Manage your reports and approve claim requests.</p>
                </div>
                <Link 
                    to="/add-item" 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/20"
                >
                    + Report New Item
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatsCard 
                    title="Total Items" 
                    value={stats.total} 
                    icon={<Package size={24} />} 
                    color="bg-blue-600" 
                />
                <StatsCard 
                    title="Active Reports" 
                    value={stats.active} 
                    icon={<Clock size={24} />} 
                    color="bg-purple-600" 
                />
                <StatsCard 
                    title="Successfully Claimed" 
                    value={stats.claimed} 
                    icon={<CheckCircle size={24} />} 
                    color="bg-green-600" 
                />
            </div>

            {/* User Items Table */}
            <div className="glass rounded-3xl overflow-hidden border border-white/10">
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">Your Reports</h2>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5">
                                <th className="p-4 text-sm font-medium text-gray-400 uppercase tracking-wider">Item</th>
                                <th className="p-4 text-sm font-medium text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="p-4 text-sm font-medium text-gray-400 uppercase tracking-wider">Requests</th>
                                <th className="p-4 text-sm font-medium text-gray-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {items.length > 0 ? items.map((item) => (
                                <React.Fragment key={item._id}>
                                    <motion.tr 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className={`transition-colors group ${expandedItem === item._id ? 'bg-white/10' : 'hover:bg-white/5'}`}
                                    >
                                        <td className="p-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-800 flex-shrink-0">
                                                    <img 
                                                        src={item.imageUrl.startsWith('http') ? item.imageUrl : `http://localhost:5000/${item.imageUrl}`} 
                                                        alt={item.title} 
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1590374585152-ca0e81943034?q=80&w=1000&auto=format&fit=crop'; }}
                                                    />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-white">{item.title}</div>
                                                    <div className="text-sm text-gray-500">{item.category}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                                item.status === 'Lost' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                item.status === 'Found' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                'bg-blue-500/10 text-blue-500 border-blue-500/20'
                                            }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <button 
                                                onClick={() => toggleExpand(item._id)}
                                                className={`flex items-center gap-2 px-3 py-1 rounded-lg transition-colors ${item.claimRequests?.length > 0 ? 'text-blue-400 hover:bg-blue-500/10' : 'text-gray-500'}`}
                                                disabled={!item.claimRequests || item.claimRequests.length === 0}
                                            >
                                                <span className="font-medium">{item.claimRequests?.length || 0}</span>
                                                <span className="text-sm">Requests</span>
                                                {item.claimRequests?.length > 0 && (
                                                    expandedItem === item._id ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                                                )}
                                            </button>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-3 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link 
                                                    to={`/item/${item._id}`} 
                                                    className="p-2 text-gray-400 hover:text-white transition-colors"
                                                    title="View Details"
                                                >
                                                    <ExternalLink size={18} />
                                                </Link>
                                                {item.status !== 'Claimed' && (
                                                    <>
                                                        <Link 
                                                            to={`/edit-item/${item._id}`}
                                                            className="p-2 text-gray-400 hover:text-yellow-500 transition-colors"
                                                            title="Edit Post"
                                                        >
                                                            <Edit size={18} />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(item._id)}
                                                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                            title="Delete Post"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </motion.tr>
                                    
                                    {/* Expanded Requests Section */}
                                    <AnimatePresence>
                                        {expandedItem === item._id && (
                                            <motion.tr
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="bg-white/5 border-b border-white/5"
                                            >
                                                <td colSpan="4" className="p-0">
                                                    <div className="p-6 space-y-4">
                                                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Claim Requests</h3>
                                                        <div className="grid grid-cols-1 gap-3">
                                                            {item.claimRequests.map((request, idx) => (
                                                                <div key={idx} className="bg-gray-800/50 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                                                                    <div>
                                                                        <div className="font-bold text-white">{request.user?.name || 'Unknown User'}</div>
                                                                        <p className="text-gray-400 text-sm mt-1">"{request.message}"</p>
                                                                        <span className="text-[10px] text-gray-600 mt-2 block">
                                                                            {new Date(request.createdAt).toLocaleDateString()}
                                                                        </span>
                                                                    </div>
                                                                    {item.status !== 'Claimed' && (
                                                                        <button
                                                                            onClick={() => handleApproveClaim(item._id, request.user?._id || request.user)}
                                                                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all"
                                                                        >
                                                                            <Check size={16} />
                                                                            Approve
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        )}
                                    </AnimatePresence>
                                </React.Fragment>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="p-10 text-center text-gray-500">
                                        No items posted yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
