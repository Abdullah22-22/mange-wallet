import express from 'express';
import { tempAi, randomizer } from '../Ai/Temporarily.js';

const aiRouter = express.Router();

// Route for general AI insights
aiRouter.post('/test', tempAi);

// Route for stock predictions
aiRouter.post('/test1', randomizer);

export default aiRouter;
