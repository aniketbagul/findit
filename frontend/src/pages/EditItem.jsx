import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload, MapPin, Tag, AlertCircle, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const EditItem = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        category: 'Electronics',
        status: 'Lost',
    });
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const res = await api.get(`/items/${id}`);
                if (res.data.success) {
                    const { title, description, location, category, status, imageUrl } = res.data.data;
                    setFormData({ title, description, location, category, status });
                    if (imageUrl && imageUrl !== 'no-image.jpg') {
                        setPreview(`http://localhost:5000/${imageUrl}`);
                    }
                }
            } catch (err) {
                toast.error('Failed to fetch item details');
                navigate('/dashboard');
            }
            setFetching(false);
        };
        fetchItem();
    }, [id, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (image) data.append('image', image);

        try {
            const res = await api.put(`/items/${id}`, data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (res.data.success) {
                toast.success('Item updated successfully!');
                navigate('/dashboard');
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to update item';
            toast.error(errorMsg);
        }
        setLoading(false);
    };

    if (fetching) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white">
                Loading item details...
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 text-white">
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 md:p-12">
                <div className="mb-10">
                    <h1 className="text-3xl font-bold mb-2">Edit Item</h1>
                    <p className="text-gray-400">Update the details of your post.</p>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-400 mb-2">Title</label>
                            <input
                                name="title"
                                required
                                placeholder="e.g. Lost iPhone 13"
                                className="w-full bg-gray-800 border border-gray-700 p-3 rounded-xl outline-none focus:border-blue-500"
                                value={formData.title}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-400 mb-2">Status</label>
                            <div className="flex gap-4">
                                {['Lost', 'Found'].map((s) => (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, status: s })}
                                        className={`flex-1 py-3 rounded-xl border font-bold flex items-center justify-center gap-2 transition-all ${
                                            formData.status === s 
                                            ? (s === 'Lost' ? 'bg-red-900/40 border-red-500 text-red-500' : 'bg-green-900/40 border-green-500 text-green-500')
                                            : 'bg-gray-800 border-gray-700 text-gray-500'
                                        }`}
                                    >
                                        {s === 'Lost' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-400 mb-2">Location</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    name="location"
                                    required
                                    placeholder="Where was it?"
                                    className="w-full bg-gray-800 border border-gray-700 pl-12 pr-4 py-3 rounded-xl outline-none focus:border-blue-500"
                                    value={formData.location}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-400 mb-2">Category</label>
                            <div className="relative">
                                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <select
                                    name="category"
                                    className="w-full bg-gray-800 border border-gray-700 pl-12 pr-4 py-3 rounded-xl outline-none appearance-none focus:border-blue-500"
                                    value={formData.category}
                                    onChange={handleChange}
                                >
                                    <option value="Electronics">Electronics</option>
                                    <option value="Documents">Documents</option>
                                    <option value="Bags">Bags</option>
                                    <option value="Others">Others</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-400 mb-2">Description</label>
                            <textarea
                                name="description"
                                required
                                rows="4"
                                placeholder="..."
                                className="w-full bg-gray-800 border border-gray-700 p-3 rounded-xl outline-none focus:border-blue-500 resize-none"
                                value={formData.description}
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-400 mb-2">Image Upload</label>
                            <div 
                                onClick={() => document.getElementById('image-input').click()}
                                className="cursor-pointer border-2 border-dashed border-gray-800 bg-gray-800/20 hover:border-blue-500/50 rounded-2xl aspect-video flex flex-col items-center justify-center overflow-hidden"
                            >
                                {preview ? (
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <>
                                        <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center mb-2">
                                            <Upload className="text-gray-400" size={20} />
                                        </div>
                                        <p className="text-xs text-gray-500">Pick an image</p>
                                    </>
                                )}
                                <input
                                    id="image-input"
                                    type="file"
                                    className="hidden"
                                    onChange={handleImageChange}
                                    accept="image/*"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all disabled:opacity-50"
                        >
                            {loading ? 'Updating...' : 'Update Report'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditItem;
