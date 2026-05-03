import {db} from "../databse.js";
import express from "express";

const router = express.Router();

//api
router.get("/p", async (req, res)=>{
    try{
        const [p] = await db.query("SELECT * FROM projects");
        res.send([p]);
    }
    catch(error){console.log(error);}
})

router.get("/", (req,res)=>{
    res.send("<h1>testing</h1>");
})


export default router;
