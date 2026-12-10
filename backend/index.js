const express = require('express');
const cors = require('cors');
const router = require('./routes')

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json())

app.use('/api', router)

app.get('/', (req, res) => {
  res.send('CORS-enabled server');
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});