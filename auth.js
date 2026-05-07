function showRegister(){
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("registerPage").style.display = "block";
}

function showLogin(){
  document.getElementById("registerPage").style.display = "none";
  document.getElementById("loginPage").style.display = "block";
}

function register(){
  let user = document.getElementById("regUser").value;
  let pass = document.getElementById("regPass").value;

  if(!user || !pass){
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("user", user);
  localStorage.setItem("pass", pass);

  alert("Registered successfully");
  showLogin();
}

function login(){
  let user = document.getElementById("loginUser").value;
  let pass = document.getElementById("loginPass").value;

  if(user === localStorage.getItem("user") &&
     pass === localStorage.getItem("pass")){

    localStorage.setItem("loggedIn", "true");
    window.location.href = "home.html";

  } else {
    alert("Wrong credentials");
  }
}