import express from "express";
const app =express();
const port=3000;


app.get('/',(req,res)=>{
    res.send("Hey Learning to use HTTP Requests");
})

app.get("/contact",(req,res)=>{
    res.send("<h1>Contact Me</h1> <p>Phone no:+28001933</p> Mars,Space");
})

app.get("/about",(req,res)=>{
    res.send("<h1>About Me </h1>Hey I am here learning about backend web development");
})

app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
})
