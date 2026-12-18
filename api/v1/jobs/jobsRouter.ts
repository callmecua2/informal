import { expressRouter } from '../../..'
import { createJobs } from './create'


expressRouter.post('/create', createJobs)


export default expressRouter