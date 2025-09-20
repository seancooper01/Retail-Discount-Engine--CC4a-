// Coding Challenge 04a

//Step 2
let products = [
    {name: 'Dog', category: 'Animal', price: 1000, inventory: 50},
    {name: 'Cat', category: 'Animal', price: 750, inventory: 50},
    {name: 'Leash', category: 'Accessories', price: 50, inventory: 250},
    {name: 'Pet Food', category: 'Food', price: 25, inventory: 300},
    {name: 'Pet Toys', category: 'Toys', price: 10, inventory: 500},
]; 

//Step 3
for (let product of products) {
    let discount = 0 

    switch(product.category){
        case "Animal":
            discount = 0.20
            break;
        case "Accessories":
            discount = 0.15;
            break;
        case "Food":
        case "Toys": 
            discount = 0.10;
            break;
        default: 
            discount = 0; 
    }
    product.discountedPrice = product.price * (1-discount).toFixed(2); //store discounted price 
}; 
// console.log (products); 

// console.table(products, ["name","category","price","discountedPrice","inventory"]);

//Step 4 
let customerType = ['student', 'senior', 'regular'];


for (let type of customerType) {
    let extraDiscount = 0

    if (type === 'student') {
    extraDiscount = 0.05; // 5% off
} else if (type === 'senior') {
    extraDiscount = 0.07; //7% off
} else {extraDiscount = 0; // no discount
}}

//check 
/*
let sampleTotal = 100
let finalTotal = sampleTotal * (1 - extraDiscount);
    console.log(
        `Customer Type: ${type}
        Original Total: ${sampleTotal}
        Final Total after Discounts: ${finalTotal.toFixed(2)}
        `
    );
}; 
*/ 

//Step 5

// Code goes here