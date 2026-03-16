# Payment System

A simple payment processing REST API built with **Node.js** and **Express**, storing data in a local JSON file.

## Project Structure

```
Payment-system/
├── server.js               # HTTP server entry point
├── src/
│   ├── app.js              # Express application setup
│   ├── routes/
│   │   └── paymentRoutes.js    # Route definitions
│   ├── controllers/
│   │   └── paymentController.js # Business logic & validation
│   └── data/
│       └── paymentStore.js     # JSON file data access layer
├── data/
│   └── payments.json       # Auto-created on first run
└── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (bundled with Node.js)

## Getting Started

```bash
# Install dependencies
npm install

# Start the server (runs on port 3000 by default)
npm start
```

Set a custom port via the `PORT` environment variable:

```bash
PORT=8080 npm start
```

---

## API Endpoints

### Create a payment — `POST /payments`

**Request body:**
```json
{
  "amount": 100.50,
  "currency": "USD",
  "payer": "Alice",
  "payee": "Bob"
}
```

**Response `201`:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "amount": 100.50,
  "currency": "USD",
  "payer": "Alice",
  "payee": "Bob",
  "status": "pending",
  "createdAt": "2024-01-01T12:00:00.000Z"
}
```

---

### Retrieve a payment — `GET /payments/:id`

**Response `200`:** Payment object (same shape as above)  
**Response `404`:** `{ "error": "Payment not found: <id>" }`

---

### Update payment status — `PUT /payments/:id`

**Request body:**
```json
{ "status": "completed" }
```
Accepted values: `"completed"` or `"failed"`

**Response `200`:** Updated payment object  
**Response `404`:** `{ "error": "Payment not found: <id>" }`

---

### List all payments — `GET /payments`

**Response `200`:** Array of all payment objects

---

## Testing with curl

```bash
# Create a payment
curl -s -X POST http://localhost:3000/payments \
  -H "Content-Type: application/json" \
  -d '{"amount": 50, "currency": "GBP", "payer": "Alice", "payee": "Bob"}' | jq

# List all payments
curl -s http://localhost:3000/payments | jq

# Get payment by ID (replace <id> with the UUID from the create response)
curl -s http://localhost:3000/payments/<id> | jq

# Update payment status
curl -s -X PUT http://localhost:3000/payments/<id> \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}' | jq
```

## Testing with Postman

Import the following base URL: `http://localhost:3000`

| Method | Path | Body |
|--------|------|------|
| POST | `/payments` | `{ "amount": 50, "currency": "GBP", "payer": "Alice", "payee": "Bob" }` |
| GET | `/payments` | — |
| GET | `/payments/:id` | — |
| PUT | `/payments/:id` | `{ "status": "completed" }` |

---

## Validation Rules

| Field | Rule |
|-------|------|
| `amount` | Must be a positive number |
| `currency` | Must be a 3-letter string (e.g. `"USD"`) |
| `payer` | Must be a non-empty string |
| `payee` | Must be a non-empty string |
| `status` (update) | Must be `"completed"` or `"failed"` |

