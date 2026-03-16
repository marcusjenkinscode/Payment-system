// Route definitions for the payments resource
const express = require('express');
const router = express.Router();
const controller = require('../controllers/paymentController');

// POST /payments – create a new payment
router.post('/', controller.createPayment);

// GET /payments – list all payments
router.get('/', controller.listPayments);

// GET /payments/:id – get a single payment by ID
router.get('/:id', controller.getPaymentById);

// PUT /payments/:id – update payment status
router.put('/:id', controller.updatePaymentStatus);

module.exports = router;
