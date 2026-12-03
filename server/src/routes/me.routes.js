import { Router } from 'express'
import { getMe } from '../controllers/auth.controller.js'
import { requireAuth } from '../middlewares/requireAuth.js'

const router = Router()

router.get('/', requireAuth, getMe)

export default router