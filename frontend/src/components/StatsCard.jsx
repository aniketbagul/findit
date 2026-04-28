import React from 'react';

const StatsCard = ({ title, value, icon, color }) => {
    return (
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 relative overflow-hidden">
            {/* Background decoration */}
            <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full blur-2xl opacity-10 ${color}`}></div>
            
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1 tracking-wider">{title}</p>
                    <h3 className="text-3xl font-black text-white">{value}</h3>
                </div>
                <div className={`p-4 rounded-xl ${color} text-white`}>
                    {icon}
                </div>
            </div>
        </div>
    );
};

export default StatsCard;
