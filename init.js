const mongoose= require('mongoose');
const Chat= require('./models/chats.js')

async function main(){
    await mongoose.connect('mongodb://localhost:27017/whatsapp')

  
}

main()
.then(()=>{
    console.log("connection successfull");
})
.catch((err)=>{
    console.log(err);
})

let allChats=[


    {
        from:"Shah alam miyan",
        to:"DBUUU",
        message:"send me your db file",
        created_at:new Date(),

    },
    {
        from:"rohit",
        to:"monit",
        message:"teach me JS callbacks",
        created_at:new Date(),

    },

    {
        from:"amit",
        to:"sumit",
        message:"are u there",
        created_at:new Date(),

    },
    {
        from:"Shubham",
        to:"rahul",
        message:"send me your project",
        created_at:new Date(),

    },
    {
        from:"tony",
        to:"peter",
        message:"i love you 3000",
        created_at:new Date(),  
    }
];




Chat.insertMany(allChats);