var nameInput = document.querySelector("#signupName");
var emailInput = document.querySelector("#signupEmail");
var passwordInput = document.querySelector("#signupPassword");
var registerBtn = document.querySelector("#registerBtn");

var users = [];

registerBtn.addEventListener("click", function () {
  registerUser();
});

function registerUser() {
  var userInfo = {
    name: nameInput.value,
    email: emailInput.value,
    password: passwordInput.value,
  };

  var msg = document.querySelector(".not-valid");

  var users = JSON.parse(localStorage.getItem("users")) || [];
  var isExist = false;

  if (!userInfo.name || !userInfo.email || !userInfo.password) {
    
    msg.classList.replace("text-success", "text-danger");

  msg.innerHTML = "All inputs is required";
    return;
  }

  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value)) {
  
    msg.classList.replace("text-success", "text-danger");

  msg.innerHTML = "Email not valid";
    return;
  }

  

  for (var i = 0; i < users.length; i++) {
    if (users[i].email == userInfo.email) {
      isExist = true;
      break;
    }
  }

  if (isExist) {
    msg.classList.remove("text-success");
    msg.classList.add("text-danger");
    msg.innerHTML = "Email already exists";
    return;
  }

  users.push(userInfo);
  localStorage.setItem("users", JSON.stringify(users));

  msg.classList.replace("text-danger", "text-success");

  msg.innerHTML = "Registration successful";

  setTimeout(() => {
    window.location.href = "../index.html";
  }, 1000);
}
