import express, { type Express, type Request, type Response } from 'express';
import cookieParser from 'cookie-parser';
import authRouter from './api/v1/auth/authRouter'

const app: Express = express();
const port = 3000;


const SECRET_KEY = Bun.env.SECRET_KEY

if (!SECRET_KEY) {
  throw new Error("Error : SECRET_KEY env is missing")
}

export const secretKey : string = SECRET_KEY
export const emptyKey = "Secret Key is not found";
export const expressRouter = express.Router()

app.use(express.json())
app.use(cookieParser())



app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use('/v1/auth', authRouter)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


