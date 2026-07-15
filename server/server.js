const express = require("express");
const db = require("./db");

const app = express();

app.use(express.json());


app.get("/students",(req,res)=>{

    db.query(
        "SELECT * FROM students",
        (err,result)=>{

            if(err){
                res.send(err);
            }
            else{
                res.json(result);
            }

        }
    )

});


app.listen(5000,()=>{
    console.log("Server running on port 5000");
});