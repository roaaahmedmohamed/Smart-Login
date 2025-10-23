var emailInput = document.querySelector("#loginEmail");
var passwordInput = document.querySelector("#loginPassword");
var loginBtn = document.querySelector("#loginBtn");

loginBtn.addEventListener("click", function () {
  loginUser();
});

function loginUser() {
  var userInfo = {
    email: emailInput.value,
    password: passwordInput.value,
  };

  var msg = document.querySelector(".not-valid");
  var users = JSON.parse(localStorage.getItem("users")) || [];
  var isExist = false;

  if (!userInfo.email || !userInfo.password) {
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

  var currentUser = null;

  for (var i = 0; i < users.length; i++) {
    if (
      users[i].email == userInfo.email &&
      users[i].password == userInfo.password
    ) {
      currentUser = users[i];

      break;
    }
  }

  if (currentUser) {
    msg.classList.replace("text-danger", "text-success");
    msg.innerHTML = "Login successfully";

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    setTimeout(() => {
      window.location.href = "./html/home.html";
    }, 1000);
  } else {
    msg.classList.replace("text-success", "text-danger");

    msg.innerHTML = "incorrect email or password";
  }
}
