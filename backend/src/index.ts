import app from "./server";
const PORT = process.env.PORT || 4000
app.listen(PORT,()=>{
 console.log(`REST API is working on  port ${PORT}`);
})