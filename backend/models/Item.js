const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [1000, 'Description cannot be more than 1000 characters'],
    },
    location: {
        type: String,
        required: [true, 'Please add a location'],
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
        enum: ['Electronics', 'Documents', 'Bags', 'Others'],
    },
    imageUrl: {
        type: String,
        default: 'no-image.jpg',
    },
    status: {
        type: String,
        required: [true, 'Please add a status'],
        enum: ['Lost', 'Found', 'Claimed'],
        default: 'Lost',
    },
    owner: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    claimedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
    },
    claimRequests: [
        {
            user: {
                type: mongoose.Schema.ObjectId,
                ref: 'User',
            },
            message: String,
            createdAt: {
                type: Date,
                default: Date.now,
            },
        },
    ],
    isDeleted: {
        type: Boolean,
        default: false,
    },
    deletedAt: {
        type: Date,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Item', itemSchema);
