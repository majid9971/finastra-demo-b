const app = require('./src/app');

const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0"; // listen on all interfaces

app.listen(PORT, HOST, () => {
  console.log(`? Backend running inside container on ${HOST}:${PORT}`);
});
