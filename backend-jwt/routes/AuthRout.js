import express from 'express'
import { Register, Login, Logout, refreshToken, Me } from '../controller/AuthCon.js'
import { verifyToken } from '../middleware/VerifyToken.js'

const router = express.Router()

router.post('/login', Login)
router.post('/register', Register)
router.get('/token', refreshToken)
router.delete('/logout', Logout)
router.get('/me', verifyToken, Me)

export default router