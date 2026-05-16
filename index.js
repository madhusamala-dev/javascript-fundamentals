console.log("success"); // statement print

console.log("failed");

/*
Data types
1. String
2. Number
3. Boolean
4. Null
5. Undefined
6. Array
7. Object
*/

/*
const, let, var
*/
let name = "John"; // string
console.log("name: " + name);
let age = 25; // number
console.log("age: " + age);
let isValid = true; // boolean
console.log("isValid: " + isValid);
let address = null; // null
console.log("address: " + address);
let phoneNumber; // undefined
console.log("phoneNumber: " + phoneNumber);
let hobby = "coding"; // string
console.log("hobby: " + hobby);
let hobbies = ["reading", "coding", "traveling"]; // array
console.log("hobbies: " + hobbies);
console.log(hobbies[2]);
// JavaScript Object
let product = {
  id: 1,
  name: "Laptop",
  price: 999.99,
  discountPercentage: 10,
  rating: 4.5,
  stock: 50,
  brand: "TechBrand",
  category: "Electronics",
  address: {
    street: "123 Main St",
    city: "Techville",
  },
};

console.log(product);
console.log("Id : " + product.id);

console.log("Name : " + product.name);
console.log("Price : " + product.price);
console.log("Discount Percentage : " + product.discountPercentage);
console.log("Rating : " + product.rating);
console.log(
  "Address : " + product.address.street + ", " + product.address.city,
);

//JSON - JavaScript Object Notation
let customerJSON = {
  id: 1,
  name: "Alice",
  email: "alice@gmail.com",
  phone: "1234567890",
  address: {
    street: "456 Elm St",
    city: "Techville",
  },
};

// let customer = JSON.parse(customerJSON);
// console.log(customer.name);

function calculateDiscountedPrice(price, discountPercentage) {
  return price - (price * discountPercentage) / 100;
}

let discountedPrice = calculateDiscountedPrice(
  product.price,
  product.discountPercentage,
);
console.log("Discounted Price : " + discountedPrice);

//ES6 Features
//immutability
//once you create the data you can't change it
const PI = 3.14; // constant variable
console.log("PI: " + PI);
// PI = 2532532.23; // This will throw an error

//arrow functions
//function will be declaread as a variable
const calculateFinalPrice = (price, discountPercentage) => {
  return price - (price * discountPercentage) / 100;
};

console.log(
  "Final Price : " +
    calculateFinalPrice(product.price, product.discountPercentage),
);

//call back functions
// api calls, event handling, asynchronous programming

function f1() {
  console.log("f1");
  f2();
}
function f2() {
  console.log("f2");
}

f1();

//function is passed as an argument to another function

//callback functions are used in async programming
//functional programming

function processOrder(callback) {
  console.log("Processing order...");
  callback();
}

processOrder(() => {
  console.log("Payment successful, order completed.");
});

function processOrder1() {
  console.log("Processing order...");

  orderCompleted();
}
function orderCompleted() {
  console.log("Payment successful, order completed.");
}

processOrder1();

//arrays

//group the data together
let numbers = [1, 2, 3, 4, 5];
console.log("Numbers: " + numbers);
console.log("First number: " + numbers[0]);
console.log("Length of numbers array: " + numbers.length);

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 999.99,
    discountPercentage: 10,
    rating: 4.5,
    stock: 50,
    brand: "TechBrand",
    category: "Electronics",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 599.99,
    discountPercentage: 5,
    rating: 4.2,
    stock: 100,
    brand: "TechBrand",
    category: "Electronics",
  },
  {
    id: 3,
    name: "Tablet",
    price: 299.99,
    discountPercentage: 15,
    rating: 4.0,
    stock: 75,
    brand: "TechBrand",
    category: "Electronics",
  },
  {
    id: 4,
    name: "Headphones",
    price: 199.99,
    discountPercentage: 20,
    rating: 4.3,
    stock: 150,
    brand: "TechBrand",
    category: "Electronics",
  },
];

console.log(products);

//length , number of elements in the array
console.log("Number of products: " + products.length);

//important array methods

/*
push() - add an element to the end of the array
pop() - remove the last element from the array
*/

products.push({
  id: 5,
  name: "Smartwatch",
  price: 199.99,
  discountPercentage: 10,
  rating: 4.1,
  stock: 80,
  brand: "TechBrand",
  category: "Electronics",
});
console.log(products);

//products.pop(); removes the last element from the array
console.log(products.length);

const printProductDetails = (product) => {
  console.log("--------------------------------");
  console.log("Id : " + product.id);
  console.log("Name : " + product.name);
  console.log("Price : " + product.price);
  console.log("Discount Percentage : " + product.discountPercentage);
  console.log("Rating : " + product.rating);
  console.log("Stock : " + product.stock);
  console.log("Brand : " + product.brand);
  console.log("Category : " + product.category);
  console.log("-----------------------------");
};

//forEach() - iterate over the array and perform a function on each element
products.forEach((product) => {
  printProductDetails(product);
});

//filter() - create a new array with all elements that pass the test implemented by the provided function
/*
product above 4.5 rating

*/
const highRatedProducts = products.filter((product) => product.rating >= 4.2);
console.log("High Rated Products: ");
highRatedProducts.forEach((product) => {
  printProductDetails(product);
});

const affordableProducts = products.filter(
  (product) => product.price >= 299 && product.price <= 599,
);
console.log("Affordable Products: ");
affordableProducts.forEach((product) => {
  printProductDetails(product);
});

const findById = (products, id) => {
  return products.find((product) => product.id === id);
};

//find() - returns the value of the first element in the array that satisfies the provided testing function
const productById = findById(products, 3);
console.log("Product with Id 3: ");
printProductDetails(productById);

//JavaScript == checks only data number == string true '1' == 1 true
//JavaScript === checks data type and value '1' === 1 false

const categories = products.map((product) => product.category);
console.log("Categories: " + categories);

//reduce() - executes a reducer function on each element of the array, resulting in a single output value
let totalStockNo = 0;
products.forEach((product) => {
  totalStockNo += product.stock;
});
console.log("Total Stock No: " + totalStockNo);

const totalStock = products.reduce(
  (total, product) => total + product.stock,
  0,
);
console.log("Total Stock: " + totalStock);
console.log(`Total Stock  ${totalStock}`);
