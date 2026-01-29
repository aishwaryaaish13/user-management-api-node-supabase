import express from 'express';
import userRoutes from './routes/user.routes.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API root working');
});

app.post('/test', (req, res) => {
  res.json({
    message: 'POST is working',
    body: req.body
  });
});

// ✅ THIS LINE WAS MISSING
app.use('/api/users', userRoutes);

export default app;
