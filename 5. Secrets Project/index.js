//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming


import express from "express";
import bodyParser from "body-parser";
import {dirname} from "path";
import { fileURLToPath } from "url";


const dir_name=dirname(fileURLToPath(import.meta.url));
const app=express();
const port=3000;
var password="ILoveFormula1";


app.use(bodyParser.urlencoded({extended:true}));



app.post("/check",(req,res)=>{
    console.log(req.body);
    if(req.body["password"]===password){
        res.sendFile(dir_name+"/public/secret.html");
    }
    else{
        res.redirect("/");
    }
})

app.get("/",(req,res)=>{
    res.sendFile(dir_name+"/public/index.html");
})

app.listen(port,()=> {
    console.log(`Server running of port ${port}`)
})