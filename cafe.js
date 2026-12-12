// ეს ფაილი აღრიცხავს კაფეს შეკვეთებს და ითვლის ჯამურ ღირებულებას.

const cafeName = "Corner Cafe";
const customerName = "Nino";
const drink = "Latte";

let cupCount = 1;
let totalPrice = 6;
let isPaid = false;

console.log(cafeName + " is open");

console.log("Customer: " + customerName);
console.log("Order: " + cupCount + " x " + drink);
console.log("Total: " + totalPrice + " GEL");
console.log("Paid: " + isPaid);

console.log(typeof customerName, typeof cupCount, typeof isPaid);

console.log(`Customer: ${customerName}`);
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);

const orderLine = `Order: ${cupCount} x ${drink}`;

cupCount = cupCount + 1;
totalPrice = totalPrice + 6;
isPaid = true;

console.log("--- after changes ---");
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);

console.log(`
=========================
      ${cafeName}
=========================
Customer: ${customerName}
Order:    ${cupCount} x ${drink}
Total:    ${totalPrice} GEL
Paid:     ${isPaid}
=========================
`);

console.log(orderLine);

const phoneNumber = "555123456";
const tableNumber = 4;
// ტელეფონის ნომერი string-ია, რადგან მასზე მათემატიკურ მოქმედებებს არ ვატარებთ (და შეიძლება + ნიშნით ან ნულით იწყებოდეს), ხოლო მაგიდის ნომერი ჩვეულებრივი რიცხვია (number).
console.log(typeof phoneNumber, typeof tableNumber);