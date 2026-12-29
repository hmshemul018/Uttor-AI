const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Uttor-AI Bot is running!');
});

app.post('/webhook', (req, res) => {
  console.log('Webhook received:', req.body);
  res.status(200).send('EVENT_RECEIVED');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 
