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

//check 
// console.log (products); 

// console.table(products, ["name","category","price","discountedPrice","inventory"]);

//Step 4 
let customerTypes = ['student', 'senior', 'regular'];


for (let type of customerTypes) {
    let extraDiscount = 0

    if (type === 'student') {
    extraDiscount = 0.05; // 5% off
} else if (type === 'senior') {
    extraDiscount = 0.07; //7% off
} else {extraDiscount = 0; // no discount
}}; 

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
for (let i = 0; i < 3; i++) {
    let subTotal = 0; 
    let customerType = customerTypes[i] || 'regular'; 
    let extraDiscount = 0; 

    if (customerType === 'student') {
        extraDiscount = 0.05;
    }   else if (customerType === 'senior') {
        extraDiscount = 0.07;
    } else {
        extraDiscount = 0;
}

for (let product of products) {
    let unitPrice;

  if (product.discountedPrice) {
    unitPrice = product.discountedPrice;
  } else {
    unitprice = product.price;
}

    if (product.inventory > 0) {
        subTotal += unitPrice;
        product.inventory = product.inventory -1; 
    } else {
        console.log(`Out of stock: ${product.name}`); 
    }
}

let finalTotal = subTotal - (subTotal * extraDiscount);

const percent = Math.round(extraDiscount*100); 
console.log(`
    Customer: ${i +1} (${customerType}) 
    Subtotal: $${subTotal.toFixed(2)} 
    Extra Disc: ${percent}% 
    Final: $${finalTotal.toFixed(2)}`
    );


    
}
// Step 6 
let sampleProduct = products[0];
console.log("Logging key/value pairs:"); 

for (let key in sampleProduct) {
    console.log(key + ": " + sampleProduct[key]); 
}; 