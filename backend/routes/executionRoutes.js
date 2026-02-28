import express from 'express';
import { executeSql } from '../controllers/executionController.js';

const router = express.Router();

router.post('/', executeSql);

export default router;
