// Coding Challenge 00

// Code goes here

let products = [
    {sku: '101', name: 'iPhone 20', category: 'electronics', price: 199, inventory: 67},
    {sku: '202', name: 'Sweatpants', category: 'apparel', price: 29.99, inventory: 21},
    {sku: '303', name: 'Protein Shake', category: 'groceries', price: 7.99, inventory: 150},
    {sku: '404', name: 'Detergent Pods', category: 'groceries', price: 14.99, inventory: 134},
    {sku: '505', name: 'Hammer', category: 'default', price: 49.99, inventory: 41}
];

for (let product of products) {
    let discount = 0;
    switch (product.category) {
        case "electronics":
            discount = 0.2
            break;
        case "apparel":
            discount = 0.15
            break;
        case "groceries":
        case "household":
            discount = 0.1
            break;
        case "default":
            discount = 0
            break;
    }
    let promoPrice = product.price*(1-discount);
    product.promoPrice = promoPrice;
};
console.log(products);

const customers = [
    {id: 1, customerType: "regular", couponCode: "SAVE10", taxRate: 0.085,
        cart: [{sku: 101, qty: 1}, {sku: 404, qty: 2}]},
    {id: 2, customerType: "student", couponCode: "FREESHIP", taxRate: 0.085,
        cart: [{sku: 202, qty: 2}, {sku: 303, qty: 3}]},
    {id: 3, customerType: "senior", couponCode: "", taxRate: 0.085,
        cart: [{sku: 404, qty: 4}, {sku: 505, qty: 2}]},
    
];

if (customers.customerType = "senior")

for (let customer of customers) {
    let discount = 0;
    switch (customer.customerType) {
        case "senior":
            discount = 0.07
            break;
        case "student":
            discount = 0.05
            break;
        case "regular":
            discount = 0
            break;
    }
    let addedDiscount = customer.promoPrice*(1-discount);
    customer.addedDiscount = addedDiscount;
};