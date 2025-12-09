

const express = require('express');
const app = express();
const port = 3000;

const mongoose = require('mongoose');


mongoose.connect("mongodb+srv://dharaneeshr:1234@cluster0.5lsjd4b.mongodb.net/Fooddb")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));


const Food = require('./models/Food');


app.get('/', (req, res) => {
    res.send("hello");
});


const food = new Food({
    foodName: "CHICKEN RICE",
    price: 500
});

food.save()
.then(() => console.log("FOOD SAVED"))
.catch((err) => console.log(err));

app.listen(port, () => {
    console.log(`running on port ${port}`);
});
