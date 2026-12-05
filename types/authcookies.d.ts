import { JwtPayload } from "jsonwebtoken"


export interface UserLogin extends JwtPayload {
    id : string;
    firstName : string;
    status : string;
    address : string;
}

interface userPending {
    email : string
}

declare global {
    namespace Express {
        interface Request {
            user : UserLogin
            userPending : userPending
        }
    }
}


