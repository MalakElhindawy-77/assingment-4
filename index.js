

import express from "express"
import path from "node:path";
import fs from "node:fs";



let port = 3000;
const usersFile = path.resolve("./users.json");
let usersArr = JSON.parse(fs.readFileSync(usersFile))


const app = express();
app.use(express.json());


app.post("/user", (req,res,next) => {
    let data =req.body;
    let dataEmail  = req.body.email;

    const emailExist = usersArr.find((user)=>{return user.email == dataEmail})
    console.log(emailExist);
    

    if (emailExist == undefined) {
        usersArr.push(data)
        fs.writeFileSync(usersFile,JSON.stringify(usersArr,null,2),"utf-8")
        res.send({"message": "user added successfully"})

    } else {
        res.send({"message":"email already in use"})

    }

    console.log(`data: ${data} ||| Email: ${dataEmail}`);
    
})

app.patch("/user/:id" , (req,res,next)=>{
    console.log("patch req");
    
    const id = req.params.id
    let data = req.body

    console.log(`data :  ${Object.keys(req.body)}`);
    
    let user = usersArr.find((user)=> user.id == id)
    let userIndex = usersArr.findIndex((user)=> user.id == id)

    if (user == undefined) {
        res.statusCode(404).json({"message" : "User not found"})
    } else {
        usersArr.splice(userIndex,1)
        user = {...user , ...data}
        usersArr.push(user)
        fs.writeFileSync(usersFile ,JSON.stringify(usersArr,null,2),"utf-8")

        res.send(`user ${Object.keys(data)} changed succesfully`)

    }


})

app.delete("/user",(req,res,next)=>{
    const id = req.body.id;
    const idIndex = usersArr.findIndex ((user)=> user.id == id )
    if(idIndex == -1){
        res.send({"message": "user not found"})
    }
    else{
        usersArr.splice(idIndex,1)
        fs.writeFileSync(usersFile,JSON.stringify(usersArr,null,2))
        res.send({"message": "user deleted"})
    }

})

app.delete("/user/:id",(req,res,next)=>{
    const id = req.params.id;
    const idIndex = usersArr.findIndex ((user)=> user.id == id )
    if(idIndex == -1){
        res.send({"message": "user not found"})
    }
    else{
        usersArr.splice(idIndex,1)
        fs.writeFileSync(usersFile,JSON.stringify(usersArr,null,2))
        res.send({"message": "user deleted"})
    }

})

app.get("/user/getByName" , (req,res,next) => {
    let userName = req.query.name
    // console.log(req.query);
    
    
    const userExist = usersArr.filter((user) => user.name == userName )
    if (userExist.length == 0) {
        res.send({"message":"user not found"});
    } else {
        res.send(userExist);
    }
})

app.get("/user" , (req,res,next) => {
    res.send(usersArr);
})

app.get("/user/filter" ,(req,res,next)=>{

    const minAge = req.query.minAge;
    let userExist = usersArr.filter((user) => user.age >= minAge )
    if (userExist.length == 0) {
        res.json({"message": "no user match"})
    }
    else res.json(userExist)
    


} )

app.get("/user/:id" , (req , res , next) => {
    const id = req.params.id
    // console.log(id);
    
    const userExist = usersArr.find((user)=>  user.id == id )
    // console.log(userExist);
    
    if(userExist === undefined){
        // console.log("here")
        res.json({"message":"user not found"})
    }
    else{
        res.send(userExist);
    }

})




app.listen(port , () => {console.log(`app is running on ${port}`)})