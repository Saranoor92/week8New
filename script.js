let cart = [];
let total = 0;

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let message = document.getElementById("login-message");

  if (username !== "" && password !== "") {
    window.location.href = "index.html";
  } else {
    message.innerHTML = "Please enter your username and password.";
  }
}

function addSneakers() {
  cart.push("White Sneakers");
  total = total + 59.99;

  document.getElementById("cart-items").innerHTML += "<li>White Sneakers - $59.99</li>";
  document.getElementById("total").innerHTML = total.toFixed(2);
}

function addHoodie() {
  cart.push("Black Hoodie");
  total = total + 39.99;

  document.getElementById("cart-items").innerHTML += "<li>Black Hoodie - $39.99</li>";
  document.getElementById("total").innerHTML = total.toFixed(2);
}

function addWatch() {
  cart.push("Gold Watch");
  total = total + 89.99;

  document.getElementById("cart-items").innerHTML += "<li>Gold Watch - $89.99</li>";
  document.getElementById("total").innerHTML = total.toFixed(2);
}