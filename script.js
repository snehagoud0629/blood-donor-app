function hideAll() {
  document.querySelectorAll(".container > div").forEach(d => d.classList.add("hidden"));
}

function login() {
  hideAll();
  document.getElementById("homePage").classList.remove("hidden");
}

function showSignup() {
  hideAll();
  document.getElementById("signupPage").classList.remove("hidden");
}

function signup() {
  backToLogin();
}

function backToLogin() {
  hideAll();
  document.getElementById("loginPage").classList.remove("hidden");
}

function showDonor() {
  hideAll();
  document.getElementById("donorPage").classList.remove("hidden");
}

function showRequester() {
  hideAll();
  document.getElementById("requesterPage").classList.remove("hidden");
}

function showRequests() {
  hideAll();
  document.getElementById("requestPage").classList.remove("hidden");
}

function acceptRequest(name) {
  document.getElementById("donorName").innerText = name;
  hideAll();
  document.getElementById("certificatePage").classList.remove("hidden");
}

function goHome() {
  hideAll();
  document.getElementById("homePage").classList.remove("hidden");
}

function logout() {
  backToLogin();
}

function showRequestForm() {
  document.getElementById("requestForm").classList.remove("hidden");
  document.getElementById("acceptedBox").classList.add("hidden");
}

function showAccepted() {
  document.getElementById("requestForm").classList.add("hidden");
  document.getElementById("acceptedBox").classList.remove("hidden");
}

function submitRequest() {
  alert("Request Submitted");
}