function login(){
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if(u === "manzi vicky" && p === "vicky12@"){
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadData();
  } else {
    alert("Wrong credentials");
  }
}

function logout(){
  window.location.href = "home.html";
}
 function loadData(){
  let messages = JSON.parse(localStorage.getItem("messages")) || [];
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  document.getElementById("msgCount").innerText = messages.length;
  document.getElementById("bookCount").innerText = bookings.length;

  let msgBox = document.getElementById("messages");
  let bookBox = document.getElementById("bookings");

  msgBox.innerHTML = "";
  bookBox.innerHTML = "";

  // MESSAGES
  messages.forEach((m, i)=>{
    msgBox.innerHTML += `
      <div>
        <b>${i+1}. ${m.name}</b><br>
        ${m.email}<br>
        ${m.text}
        <hr>
      </div>
    `;
  });

  // BOOKINGS
  bookings.forEach((b, i)=>{
    bookBox.innerHTML += `
      <div>
        <b>${i+1}. ${b.name}</b><br>
        🚗 ${b.car}<br>
        🔢 ${b.plate}<br>
        📅 ${b.date}
        <hr>
      </div>
    `;
  });
}
function showSection(id){
  document.getElementById("dashboardSection").style.display = "none";
  document.getElementById("historySection").style.display = "none";

  document.getElementById(id).style.display = "block";
}
let historyBox = document.getElementById("historyBox");

historyBox.innerHTML = "";

// combine messages + bookings
messages.forEach(m=>{
  historyBox.innerHTML += `
    <p>📩 Message from <b>${m.name}</b>: ${m.text}</p>
  `;
});

bookings.forEach(b=>{
  historyBox.innerHTML += `
    <p>📅 Booking: <b>${b.name}</b> (${b.plate}) on ${b.date}</p>
  `;
});
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

console.log(bookings);

// Example display
bookings.forEach(b => {
  document.body.innerHTML += `
    <p>${b.name} - ${b.service} - ${b.date}</p>
  `;
});