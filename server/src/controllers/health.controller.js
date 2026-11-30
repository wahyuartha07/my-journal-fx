export const getHealth = (req, res) => {
    res.json({
        message: 'OK',
        data: {
            status: 'healthy',
            time: new Date().toISOString()
        }
    });
};