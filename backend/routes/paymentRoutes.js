const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const paymentController = require('../controllers/paymentController');
const router = express.Router();

router.post('/payments', authMiddleware, paymentController.recordPayment);
router.get('/payments/user', authMiddleware, paymentController.listUserPayments);

module.exports = router;