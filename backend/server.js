import express from "express";
import apiROUTES from "./routes/api.js"
const app = express();

//routes using built in express router


app.use(express.static("../frontend/practice5/dist"));
//connecting to server

app.use(apiROUTES);
app.listen(4000, ()=>console.log("connected on port 4000"));






