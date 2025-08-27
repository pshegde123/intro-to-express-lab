const express = require('express');
const validator = require('validator');

const app = express();
const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];


app.get('/', (req,resp)=>{    
    resp.send(`<h1>Intro to Express Lab</h1>`);
});
app.get('/greetings/:name', (req,resp)=>{    
    resp.send(`<h1>Hello there, ${req.params.name}!</h1>`);
});
app.get('/roll/:number', (req,resp)=>{    
    const num = req.params.number;
    if(!validator.isNumeric(num)){
        resp.send('<h2>You must specify a number.</h2>');
    }

    let max = parseInt(num);
    let min = 0;
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    resp.send(`<h1>You rolled a ${randomNumber}</h1>`);
});
app.get('/collectibles/:index', (req,resp)=>{    
    const index = parseInt(req.params.index);
    if(index > collectibles.length){
        resp.send('<h1>This item is not yet in stock. Check back soon!</h1>');
    }

    const itemName = collectibles[index].name;
    const itemPrice = collectibles[index].price;

    resp.send(`<h1>So, you want the ${itemName}? For $${itemPrice}, it can be yours!</h1>`);
});
app.get('/shoes', (req,resp)=>{
    const reqQuery = req.query;  
    const objectSize = Object.keys(reqQuery).length;    
    
    /* No request parameters */
    if(objectSize === 0) /* Show all shoes */
    {          
        resp.send(shoes);
    }
    if(reqQuery.type) /* Show only shoes of the specified type */
    {
        const filtedShoes = shoes.filter(shoe => shoe.type === reqQuery["type"]);
        resp.send(filtedShoes);
    }
    if(reqQuery['min-price'])/* Show only shoes of the price less than min-price parameter */
    {        
        const minpriceShoes  = shoes.filter(shoe => shoe.price > parseInt(reqQuery['min-price']));
        resp.send(minpriceShoes);
    }
    if(reqQuery['max-price'])/* Show only shoes of the price more than max-price parameter */
    {       
        const maxPriceShoes = shoes.filter(shoe => shoe.price <= parseInt(reqQuery['max-price']));
        resp.send(maxPriceShoes);
    }
});
app.listen(3000, ()=>{
    console.log('Listening on port 3000');
});