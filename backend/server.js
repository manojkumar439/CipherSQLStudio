import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectMongoDB } from './config/db.js';
import assignmentRoutes from './routes/assignmentRoutes.js';
import executionRoutes from './routes/executionRoutes.js';
import hintRoutes from './routes/hintRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/assignments', assignmentRoutes);
app.use('/api/execute', executionRoutes);
app.use('/api/hint', hintRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'CipherSQLStudio Backend Running' });
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start server
const startServer = async () => {
    try {
        await connectMongoDB();
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
