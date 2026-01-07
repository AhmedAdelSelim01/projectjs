// User data
const superUser = {
  fullname: "Ahmed",
  email: "ahmed@gmail.com",
  password: "123456",
};

const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  // Get values from input
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  // Get saved user from localStorage
  const savedUser = JSON.parse(localStorage.getItem("userData"));
  console.log(savedUser);

  if (!savedUser) {
    alert("No user found! Please register first.");
    return;
  }

  // Check email and password
  if (email === savedUser.email && password === savedUser.password) {
    // Redirect to home page
    window.location.href = "../home/Home.html";
  } else {
    alert("Invalid email or password");
  }
});
