import express from 'express';
import connect from '../controllers/authController.js';
const router = express.Router();

router.post('/connect', connect);


export default router