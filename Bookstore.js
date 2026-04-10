let customerName = "Abiodun";
let customerAge = 32;
let bookTitle = "Purple Hibiscus";
let bookPrice = 3000;
let quantity = 10;
let isStudent = true;


console.log(`Customer Name: ${customerName}`)
console.log(`Customer Age: ${customerAge}`)
console.log(`Book Title: ${bookTitle}`)
console.log(`Book Price: ${bookPrice}`)
console.log(`Quantity: ${quantity}`)
console.log(`Is the customer a student: ${isStudent}`)


// Arithmetic Operators
const totalPrice = bookPrice * quantity
console.log(`Total cost of the book is ${totalPrice}`)


// Comparism Operators
let isAdult = customerAge >= 18;
let quantityOfBooks = quantity > 3
let priceOfBook = bookPrice == 5000
console.log(`Is the customer an Adult? ${isAdult}`)
console.log(`Is the customer buying more than 5 books? ${quantityOfBooks}`)
console.log(`Is the book price equal to 5000? ${priceOfBook}`)


// Non-Primitive Data Type and this is object
const customerOrder = {
    customerName: "Esther",
    bookTitle: "Javascript Basics",
    quantity: "5",
    totalPrice: "15000",
}
console.log(customerOrder)