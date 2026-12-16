import expres from 'express'
import { createNewUser } from './create'
import { loginUser } from './login'
import { verifyUser } from './verify'

const router = expres.Router()

router.post("/create", createNewUser)
router.post("/login", loginUser)
router.post('/verifyUser', verifyUser)

export default router