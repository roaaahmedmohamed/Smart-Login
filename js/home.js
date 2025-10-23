var currentUser = JSON.parse(localStorage.getItem("currentUser"));
var welcomeMsg = document.querySelector("#userName");
var logoutBtn = document.querySelector("#logoutBtn");

if (currentUser) {
  welcomeMsg.innerHTML = `Welcome ${currentUser.name}`;
}

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("currentUser");
  window.location.href = "../index.html";
});
