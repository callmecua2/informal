import expres from 'express'
import { createNewUser } from './create'
import { loginUser } from './login'
import { verifyUser } from './verify'
import { userLogout } from './logout'

const router = expres.Router()

router.post("/create", createNewUser)
router.post("/login", loginUser)
router.post('/verify', verifyUser)
router.post('/logout', userLogout)

export default router