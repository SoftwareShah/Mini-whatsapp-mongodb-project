const express = require('express');
const app= express();

const mongoose= require('mongoose');
const Chat= require('./models/chats.js')
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

const path = require('path');
app.set("views", path.join(__dirname, 'views'));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use("/public",express.static("public"));

app.use(express.urlencoded({ extended: true }));




async function  main(){
    await mongoose.connect('mongodb://localhost:27017/whatsapp')
}


// let chat1= new Chat({
//     from:"Shah alam miyan",
//     to:"DBUUU",
//     message:"send me your db file",
//     created_at:new Date(),

// });

// chat1.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// })


main()
.then(()=>{
    console.log("MongoDB Connected Successfully");
})
.catch((err)=>{
    console.log(err)
})



// Index Route

app.get('/chats',async(req,res)=>{
    let chats= await Chat.find();
    // console.log(chats);
    res.render("index.ejs",{chats})
})


// new Route
app.get('/chats/new',(req,res)=>{
    res.render("new.ejs");

    })


    // Create Route

    app.post('/chats', (req,res)=>{
        let {from, to, message}= req.body;
        let newChat= new Chat({
            from: from,
            to:to,
            message:message,
            created_at: new Date(),
        });
        newChat.save().then((res)=>{
            console.log("your chat was saved");
        }).catch((err)=>console.log(err));
        res.redirect("/chats")
    } )


    // Edit
    app.get('/chats/:id/edit',async(req,res)=>{
        let {id} = req.params;
        let chat =await Chat.findById(id);
        res.render("edit.ejs",{chat});
    })

    // Update Route

    app.put ('/chats/:id', async(req,res)=>{
        let {id} = req.params;
        let {message: newMessage}= req.body;
        // console.log(newMessage);
        let updatedChat= await Chat.findByIdAndUpdate(id,{message:newMessage},{runValidators:true, new:true});

        console.log(updatedChat);
        res.redirect('/chats');

});


// Destroy routes

app.delete('/chats/:id', async(req,res)=>{
    let {id} = req.params;
   let deletedChat= await Chat.findByIdAndDelete(id);
   res.redirect('/chats');

})


app.get('/', (req,res)=>{
    res.send("root is working");
});

app.listen(3000, ()=>{
    console.log("server is running on 3000 port");
})