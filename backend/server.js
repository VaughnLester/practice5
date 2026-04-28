const express = require("express");
const sql = require("mysql2/promise");

const app = express();

app.listen(4000, ()=>console.log("connected on port 4000"));
