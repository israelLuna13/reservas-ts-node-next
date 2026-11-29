import express from 'express'
import routes from'./routes/routes'
const app = express();

app.use('/api',routes)

export default app;