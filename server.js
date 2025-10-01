import express from 'express';
import connectDB from './src/utils/db.js';
import dotenv from 'dotenv';
import authRoutes from './src/routes/authRoutes.js'

dotenv.config()

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json())

// connect to database (function handles its own logs/errors)
connectDB();

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'This is mamalink backend' });
});

app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`)
});