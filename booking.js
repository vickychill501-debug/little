function goToPayment(){
  let name = document.getElementById("name").value;
  let car = document.getElementById("car").value;
  let plate = document.getElementById("plate").value;
  let date = document.getElementById("date").value;

  if(!name || !car || !plate || !date){
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("booking", JSON.stringify({name, car, plate, date}));

  showPage("payment");
}

function toggleAccountField(){
  let method = document.getElementById("method").value;
  let account = document.getElementById("account");

  if(method === "PayPal"){
    account.placeholder = "PayPal Email (optional)";
  } else {
    account.placeholder = "Phone Number (required)";
  }
}

function payNow(){
  let method = document.getElementById("method").value;
  let amount = document.getElementById("amount").value;
  let account = document.getElementById("account").value;

  if(!amount){
    alert("Enter amount");
    return;
  }

  if(method !== "PayPal" && !account){
    alert("Phone number required");
    return;
  }

  alert("📲 Confirm payment with PIN on your phone...");

  setTimeout(() => completeBooking(), 2000);
}

function completeBooking(){
  let booking = JSON.parse(localStorage.getItem("booking"));

  // GET EXISTING BOOKINGS OR CREATE ARRAY
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  // PUSH NEW BOOKING
  bookings.push({
    name: booking.name,
    car: booking.car,
    plate: booking.plate,
    date: booking.date,
    created: new Date().toLocaleString()
  });

  // SAVE BACK
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // SUCCESS MESSAGE
  let times = ["08:00 AM","09:00 AM","10:00 AM","11:00 AM","01:00 PM"];
  let time = times[Math.floor(Math.random()*times.length)];

  document.getElementById("successText").innerHTML = `
    Hello ${booking.name},<br><br>
    Your car (${booking.plate}) is booked.<br>
    📅 ${booking.date}<br>
    ⏰ ${time}
  `;

  showPage("success");
}
const images = [
  "https://i.pinimg.com/1200x/2f/74/b7/2f74b740d72204b1a72a8fa993d793d7.jpg",
  "https://i.pinimg.com/736x/49/22/e5/4922e519093c213625d0e9eac63dd11d.jpg",
  "https://i.pinimg.com/1200x/d5/49/90/d5499028085ef7a342a33585d313a721.jpg"
];

let i = 0;

setInterval(() => {
  const img = document.getElementById("serviceImage");

  if (img) {
    i = (i + 1) % images.length;
    img.style.opacity = "0";

    setTimeout(() => {
      img.src = images[i];
      img.style.opacity = "1";
    }, 300);
  }

}, 3000);
const promoImages = [
  "https://i.pinimg.com/1200x/2f/74/b7/2f74b740d72204b1a72a8fa993d793d7.jpg",
  "https://i.pinimg.com/736x/49/22/e5/4922e519093c213625d0e9eac63dd11d.jpg",
  "https://i.pinimg.com/1200x/d5/49/90/d5499028085ef7a342a33585d313a721.jpg"
];

let p = 0;

setInterval(() => {
  const img = document.getElementById("promoImage");

  if (img) {
    p = (p + 1) % promoImages.length;

    img.style.opacity = "0";

    setTimeout(() => {
      img.src = promoImages[p];
      img.style.opacity = "1";
    }, 300);
  }

}, 3000);
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

let newBooking = {
  name: "John Doe",
  date: "2026-05-07",
  service: "Haircut"
};

bookings.push(newBooking);

localStorage.setItem("bookings", JSON.stringify(bookings));