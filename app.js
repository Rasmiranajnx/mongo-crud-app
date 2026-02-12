const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));


app.get('/', (req,res)=>{
    res.render("index");
})
app.get('/read', async (req,res)=>{
    let allUsers = await userModel.find();
    res.render("read", {allUsers});
})
app.get('/delete/:id', async (req, res) => {
    const id = req.params.id;
    await userModel.findByIdAndDelete(id);
    res.redirect('/read');
});
app.get('/edit/:id', async (req, res) => {
    const id = req.params.id;
    let user = await userModel.findById(id);
    res.render("edit", {user});
});

app.post('/update/:id', async (req, res) => {
    const id = req.params.id;

    let { name, email, image } = req.body;

    await userModel.findByIdAndUpdate(id, {
        name,
        email,
        image
    });

    res.redirect('/read');
});


app.post('/create', async (req,res)=>{
    let {name, email, image} = req.body;
    let createdUser = await userModel.create({
        name,
        email,
        image
    })
    res.redirect("/read");
});

app.listen(3000);