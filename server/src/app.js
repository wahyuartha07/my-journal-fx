import express from 'express';

const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({
        message: 'OK',
        data: { status: 'healthy', time: new Date().toISOString() },

    });
});

export default app;