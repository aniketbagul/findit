const Item = require('../models/Item');

// @desc    Add new item
// @route   POST /api/items
// @access  Private
exports.addItem = async (req, res) => {
    try {
        const { title, description, location, category, status } = req.body;
        
        const imageUrl = req.file ? req.file.path : 'no-image.jpg';

        const item = await Item.create({
            title,
            description,
            location,
            category,
            status,
            imageUrl,
            owner: req.user.id,
        });

        res.status(201).json({ success: true, data: item });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get all items
// @route   GET /api/items
// @access  Public
exports.getItems = async (req, res) => {
    try {
        const { search, category, status, location } = req.query;
        
        let query = {};
        
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }
        
        
        if (category) query.category = category;
        if (status) query.status = status;
        if (location) query.location = { $regex: location, $options: 'i' };
        
        query.isDeleted = false; // Exclude deleted items from public view

        const items = await Item.find(query).populate('owner', 'name').sort('-createdAt');

        res.status(200).json({ success: true, count: items.length, data: items });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get single item
// @route   GET /api/items/:id
// @access  Public
exports.getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id).populate('owner', 'name email');

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        res.status(200).json({ success: true, data: item });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Claim an item
// @route   POST /api/items/:id/claim
// @access  Private
exports.claimItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        if (item.status === 'Claimed') {
            return res.status(400).json({ success: false, message: 'Item already claimed' });
        }

        const { message } = req.body;

        // Check if already requested
        const alreadyRequested = item.claimRequests.find(
            (reqUser) => reqUser.user.toString() === req.user.id
        );

        if (alreadyRequested) {
            return res.status(400).json({ success: false, message: 'Claim request already sent' });
        }

        item.claimRequests.push({ user: req.user.id, message });
        await item.save();

        res.status(200).json({ success: true, message: 'Claim request sent successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Approve a claim request
// @route   PUT /api/items/:id/approve-claim
// @access  Private (Owner only)
exports.approveClaim = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        if (item.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        const { claimerId } = req.body;

        if (!claimerId) {
            return res.status(400).json({ success: false, message: 'Claimer ID required' });
        }

        item.status = 'Claimed';
        item.claimedBy = claimerId;
        await item.save();

        res.status(200).json({ success: true, data: item });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Private (Owner only)
exports.updateItem = async (req, res) => {
    try {
        let item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        // Make sure user is owner
        if (item.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        if (req.file) {
            req.body.imageUrl = req.file.path;
        }

        item = await Item.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: item });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
// @access  Private (Owner only)
exports.deleteItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        // Make sure user is owner
        if (item.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        item.isDeleted = true;
        item.deletedAt = Date.now();
        await item.save();

        res.status(200).json({ success: true, message: 'Item deleted successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get user dashboard stats and items
exports.getUserDashboard = async (req, res) => {
    try {
        const items = await Item.find({ owner: req.user.id, isDeleted: false })
            .populate('claimRequests.user', 'name email');
        
        const stats = {
            total: items.length,
            active: items.filter(item => item.status !== 'Claimed').length,
            claimed: items.filter(item => item.status === 'Claimed').length
        };

        res.status(200).json({ success: true, stats, items });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

