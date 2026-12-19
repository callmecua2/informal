import { expressRouter } from '../../../router'
import { createNewUser } from './create'
import { loginUser } from './login'
import { verifyUser } from './verify'
import { userLogout } from './logout'


expressRouter.post("/create", createNewUser)
expressRouter.post("/login", loginUser)
expressRouter.post('/verify', verifyUser)
expressRouter.post('/logout', userLogout)

export default expressRouter