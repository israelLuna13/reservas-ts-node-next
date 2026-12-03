import express from 'express'
import routes from'./modules/resource.routes'
import { errorHandler, notFoundHandler } from './shared/errorHandler';
const app = express();

app.use(express.json())
app.use('/api',routes)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;