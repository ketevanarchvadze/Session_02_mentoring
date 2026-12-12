const discount = 5;

// TypeError: Assignment to constant variable (const-ით შექმნილი ცვლადის შეცვლა არ შეიძლება, ამიტომ შევცვალეთ let-ით)
let price = 25;
price = price - discount;

// SyntaxError: Unterminated template literal (ბოლოში აკლდა დამხურავი დახრილი ბრჭყალი `)
console.log(`Final price: ${price} GEL`);

// ლოგიკური შეცდომა (ერორს არ აგდებდა, მაგრამ ტექსტად ბეჭდავდა ${discount}-ს, რადგან ორმაგი ბრჭყალები ეწერა template literal-ის ნაცვლად)
console.log(`Discount: ${discount} GEL`);

let seat = 7;

// SyntaxError: Identifier 'seat' has already been declared (უკვე არსებულ ცვლადს ხელახლა let აღარ ეწერება)
seat = 8;

// ReferenceError: Seat is not defined (JavaScript-ში დიდ და პატარა ასოებს მნიშვნელობა აქვს: ცვლადს ჰქვია seat და არა Seat)
console.log(seat);