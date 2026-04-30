const app = require("./server.js");
const db = require("./databse.js");

//api
app.get("/p", async (req, res)=>{
    try{
        const [p] = await db.query("SELECT * FROM projects");
        res.send([p]);
    }
    catch(error){console.log(error);}
})

