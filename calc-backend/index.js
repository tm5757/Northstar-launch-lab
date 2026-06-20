const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Supported operations
const ops = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => b === 0 ? { error: 'Division by zero' } : a / b,
  power: (a, b) => Math.pow(a, b),
  modulo: (a, b) => a % b,
};

app.post('/api/calculate', (req, res) => {
  const { operation, a, b } = req.body;

  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({ error: 'Both a and b must be numbers' });
  }

  const fn = ops[operation];
  if (!fn) {
    return res.status(400).json({
      error: `Unsupported operation. Use one of: ${Object.keys(ops).join(', ')}`
    });
  }

  const result = fn(a, b);
  if (result && result.error) {
    return res.status(400).json(result);
  }

  res.json({ operation, a, b, result });
});

// Health check
app.get('/api/health', (_, res) => res.json({ status: 'ok', service: 'calculator-api' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Calculator API running on port ${PORT}`);
});
