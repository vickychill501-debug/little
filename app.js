function checkLogin(){
  if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "index.html";
  }
}

function logout(){
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

function showPage(id){
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}
function sendMessage(){
  let messages = JSON.parse(localStorage.getItem("messages")) || [];

  let name = document.querySelector(".contact-form input:nth-child(2)").value;
  let email = document.querySelector(".contact-form input:nth-child(3)").value;
  let text = document.querySelector(".contact-form textarea").value;

  if(!name || !email || !text){
    alert("Fill all fields");
    return;
  }

  messages.push({
    name,
    email,
    text,
    time: new Date().toLocaleString()
  });

  localStorage.setItem("messages", JSON.stringify(messages));

  alert("Message sent successfully!");
}