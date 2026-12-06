import { config } from "./config";
import app from "./server";
const PORT = config.PORT
app.listen(PORT,()=>{
 console.log(`REST API is working on  port ${PORT}`);
})