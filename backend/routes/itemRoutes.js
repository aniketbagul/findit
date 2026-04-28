const express = require('express');
const {
    addItem,
    getItems,
    getItemById,
    claimItem,
    approveClaim,
    updateItem,
    deleteItem,
    getUserDashboard,
} = require('../controllers/itemController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getItems);
router.get('/dashboard', protect, getUserDashboard);
router.get('/:id', getItemById);

router.post('/', protect, upload.single('image'), addItem);
router.put('/:id', protect, upload.single('image'), updateItem);
router.delete('/:id', protect, deleteItem);

router.post('/:id/claim', protect, claimItem);
router.put('/:id/approve-claim', protect, approveClaim);

module.exports = router;
