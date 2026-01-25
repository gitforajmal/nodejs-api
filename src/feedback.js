import { Router } from "express";
import axios from "axios";

const router = Router();

const feedbackAPIUrl = process.env.FEEDBACK_API_URL || 'http://localhost:3200/';

router.get('/list', async (req, res) => {
    console.log('Fetching feedback data from remote server');
    try {
        const response = await axios.get(`${feedbackAPIUrl}remote/comments`);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch feedback data' });
    }
});

export default router;