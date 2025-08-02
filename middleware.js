const a=require("express");
const app=a();
app.use('/charan',(req,res,next)=>{
    if(20>10){
    res.send("<h1>vishnu institute of technology</h1>");
    next();
    }
})
app.listen(2000);
