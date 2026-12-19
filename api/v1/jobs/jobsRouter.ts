import expressRouter from '../auth/authRouter'
import { createJobs } from './create'


expressRouter.post('/create', createJobs)


export default expressRouter