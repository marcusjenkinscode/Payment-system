// Controller: business logic for each payment endpoint
const { v4: uuidv4 } = require('uuid');
const store = require('../data/paymentStore');

/**
 * Validate the body of a create-payment request.
 * Returns an error message string, or null when valid.
 */
function validateCreateBody({ amount, currency, payer, payee }) {
  if (amount === undefined || typeof amount !== 'number' || amount <= 0) {
    return 'amount must be a positive number';
  }
  if (
    !currency ||
    typeof currency !== 'string' ||
    currency.trim().length !== 3
  ) {
    return 'currency must be a 3-letter string';
  }
  if (!payer || typeof payer !== 'string' || payer.trim() === '') {
    return 'payer must be a non-empty string';
  }
  if (!payee || typeof payee !== 'string' || payee.trim() === '') {
    return 'payee must be a non-empty string';
  }
  return null;
}

/**
 * POST /payments – Create a new payment.
 */
async function createPayment(req, res) {
  console.log('[POST /payments] Creating payment', req.body);
  const validationError = validateCreateBody(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { amount, currency, payer, payee } = req.body;
  const payment = {
    id: uuidv4(),
    amount,
    currency: currency.trim().toUpperCase(),
    payer: payer.trim(),
    payee: payee.trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  try {
    const saved = await store.createPayment(payment);
    console.log('[POST /payments] Payment created:', saved.id);
    return res.status(201).json(saved);
  } catch (err) {
    console.error('[POST /payments] Error:', err.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * GET /payments – List all payments.
 */
async function listPayments(req, res) {
  console.log('[GET /payments] Listing all payments');
  try {
    const payments = await store.readPayments();
    console.log(`[GET /payments] Returning ${payments.length} payments`);
    return res.json(payments);
  } catch (err) {
    console.error('[GET /payments] Error:', err.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * GET /payments/:id – Retrieve a payment by ID.
 */
async function getPaymentById(req, res) {
  const { id } = req.params;
  console.log(`[GET /payments/${id}] Fetching payment`);
  try {
    const payment = await store.findPaymentById(id);
    if (!payment) {
      return res.status(404).json({ error: `Payment not found: ${id}` });
    }
    return res.json(payment);
  } catch (err) {
    console.error(`[GET /payments/${id}] Error:`, err.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * PUT /payments/:id – Update payment status.
 */
async function updatePaymentStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  console.log(`[PUT /payments/${id}] Updating status to "${status}"`);

  const VALID_STATUSES = ['completed', 'failed'];
  if (!status || !VALID_STATUSES.includes(status)) {
    return res
      .status(400)
      .json({ error: 'status must be "completed" or "failed"' });
  }

  try {
    const updated = await store.updatePaymentStatus(id, status);
    if (!updated) {
      return res.status(404).json({ error: `Payment not found: ${id}` });
    }
    console.log(`[PUT /payments/${id}] Status updated to "${status}"`);
    return res.json(updated);
  } catch (err) {
    console.error(`[PUT /payments/${id}] Error:`, err.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  createPayment,
  listPayments,
  getPaymentById,
  updatePaymentStatus,
};
