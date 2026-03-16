// Data access layer for payments stored in a JSON file
const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../../data/payments.json');

/**
 * Read all payments from the JSON file.
 * Creates the file with an empty array if it doesn't exist.
 * @returns {Promise<Array>} Array of payment objects
 */
async function readPayments() {
  try {
    const content = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    if (err.code === 'ENOENT') {
      // File doesn't exist yet – create it with an empty array
      await writePayments([]);
      return [];
    }
    throw new Error(`Failed to read payments data: ${err.message}`);
  }
}

/**
 * Write the full payments array to the JSON file.
 * Ensures the data directory exists before writing.
 * @param {Array} payments - Array of payment objects to persist
 */
async function writePayments(payments) {
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(payments, null, 2), 'utf8');
  } catch (err) {
    throw new Error(`Failed to write payments data: ${err.message}`);
  }
}

/**
 * Retrieve a single payment by its ID.
 * @param {string} id - Payment UUID
 * @returns {Promise<Object|null>} Payment object or null if not found
 */
async function findPaymentById(id) {
  const payments = await readPayments();
  return payments.find((p) => p.id === id) || null;
}

/**
 * Add a new payment to the store.
 * @param {Object} payment - Payment object to add
 * @returns {Promise<Object>} The saved payment object
 */
async function createPayment(payment) {
  const payments = await readPayments();
  payments.push(payment);
  await writePayments(payments);
  return payment;
}

/**
 * Update the status of an existing payment.
 * @param {string} id - Payment UUID
 * @param {string} status - New status value
 * @returns {Promise<Object|null>} Updated payment or null if not found
 */
async function updatePaymentStatus(id, status) {
  const payments = await readPayments();
  const index = payments.findIndex((p) => p.id === id);
  if (index === -1) return null;
  payments[index].status = status;
  await writePayments(payments);
  return payments[index];
}

module.exports = {
  readPayments,
  findPaymentById,
  createPayment,
  updatePaymentStatus,
};
