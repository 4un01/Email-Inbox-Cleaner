import express from 'express';
import connectImap from '../middleware/connectImap.js';
import scan from '../controllers/scanController.js';
import trash from '../controllers/trashController.js';
const router = express.Router();


router.post('/scan', connectImap, scan);
router.post('/trash', connectImap, trash);


export default router