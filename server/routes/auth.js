import express from 'express'
import { forgotPassword } from "../controllers/authController.js";
import { login, verify } from '../controllers/authController.js'
import authMiddleware from '../middleware/authMiddleware.js'


const router = express.Router()
router.post("/forgot-password", forgotPassword);
router.post('/login', login)
router.get('/verify', authMiddleware, verify) 

export default router