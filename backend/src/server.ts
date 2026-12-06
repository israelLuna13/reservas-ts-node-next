import express from 'express'
import routesResource from'./modules/resorces.module/resource.routes'
import authRoutes from "./modules/auth/auth.routes"
import { errorHandler, notFoundHandler } from './shared/errorHandler';
const app = express();

app.use(express.json())
app.use('/api/resources',routesResource)
app.use('/api/auth',authRoutes)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;