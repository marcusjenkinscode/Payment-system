// Entry point – starts the HTTP server
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Payment system API running on http://localhost:${PORT}`);
});
