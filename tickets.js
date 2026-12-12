const cinemaName = "Kino 10X";
const movieName = "Space Crystal";
const hallNumber = 3;
const startTime = "19:30";

console.log("Cinema: " + cinemaName);
console.log("Movie: " + movieName);
console.log("Hall: " + hallNumber);
console.log("Time: " + startTime);

const guestName = "Keti";
const rowNumber = 5;
let seatNumber = 12;
let ticketPrice = 15;
let isVip = false;

console.log(`===== ${cinemaName} =====
Movie: ${movieName}
Hall: ${hallNumber} | Time: ${startTime}
Guest: ${guestName}
Seat: row ${rowNumber}, seat ${seatNumber}
Price: ${ticketPrice} GEL
VIP: ${isVip}
====================`);

console.log(typeof movieName, typeof hallNumber, typeof startTime, typeof isVip);

let friendSeat = 13;
let temp = seatNumber; 
seatNumber = friendSeat; 
friendSeat = temp; 

console.log(`Your seat: ${seatNumber}, friend's seat: ${friendSeat}`);

isVip = true;
ticketPrice = ticketPrice + 10;

console.log("--- after upgrade ---");
console.log(`===== ${cinemaName} =====
Movie: ${movieName}
Hall: ${hallNumber} | Time: ${startTime}
Guest: ${guestName}
Seat: row ${rowNumber}, seat ${seatNumber}
Price: ${ticketPrice} GEL
VIP: ${isVip}
====================`);

const standardTicketPrice = 15;
const groupTotal = ticketPrice + standardTicketPrice + standardTicketPrice;

console.log(`Group total: ${groupTotal} GEL`);