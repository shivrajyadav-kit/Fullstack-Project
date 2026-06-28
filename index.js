const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const { authMiddleware } = require('./middleware.js');
const app = express();

app.use(express.json());

app.use(cors())
const notes = [];
const users = [{
    username:"shivraj",
    password:"12345"
}];

app.post("/signup",function(req, res){
    const username = req.body.username;
    const password = req.body.password;

    const userExists = users.find(user => user.username === username);
    if(userExists){
        return res.status(403).json({
            message: "User with this username already exits "
        })
    }
    users.push({
        username: username,
        password: password
    })

    res.json({
        message:"You have signed up"
    })
})

app.post("/signin", function(req, res) {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = users.find(user => user.username === username && user.password === password);
    if(!userExists){
        res.status(403).json({
            message:"Incorrect crendetials"
        })
        return;
    }

    const token = jwt.sign({
        username:username
    }, "shivraj0109");
    res.json({
        token: token
    })
})
app.post("/notes",authMiddleware,function(req, res){
    const username = req.username;
    const note = req.body.note;
    notes.push({note, username});

    res.json({
        message: "Done!"
    })
})


app.get("/notes", authMiddleware, function(req, res){
    const username = req.username;
    const userNotes = notes.filter(note => note.username === username);

    res.json({
       notes:userNotes
    })
})



app.get("/", function(req, res)  {
    res.sendFile("/Users/Developer/Webdev/Backend/Todo-Project/frontend/index.html")
})

app.get("/signup", function(req, res){
    res.sendFile("/frontend");
})
app.get("/signin", function(req, res){
    res.sendFile("/frontend");
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running Port: ${PORT}`);
});