import express, { type Express, type Request, type Response } from 'express';
import cookieParser from 'cookie-parser';

const app: Express = express();
const port = 3000;

app.use(express.json())
app.use(cookieParser())

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/hello', (req: Request, res : Response) => {
    res.send("hello dunia")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});