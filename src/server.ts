import express from 'express';
import { router } from './routes';
import { errorHandling } from './middlewares/erro-handling';

const app = express();
const port = 3000;

app.use(express.json());
app.use(router);

app.use(errorHandling);

app.listen(port, () => {


  console.log(`Server is running on port ${port}`);
})
