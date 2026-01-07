let submit = document.getElementById("registerBtn");
let fullname = document.getElementById("fullname");
let email = document.getElementById("email");
let password = document.getElementById("password");
let congpassword = document.getElementById("confirmPassword");
let wrongname = document.getElementById("wrongname");
let wrongemail = document.getElementById("wrongemail");
let wrongpass = document.getElementById("wrongpass");
let wrongconfirm = document.getElementById("wrongconfirm");

const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/;

const nameRegex = /^[a-zA-Z\s-']{2,50}$/;

const passwordRegex =
  /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;

submit.addEventListener("click", (e) => {
  let allIsTrue = true;
  e.preventDefault();

  ///////////////////////////////////////////////
  if (nameRegex.test(fullname.value)) {
    wrongname.innerHTML = "pleaze enter correct name";
    allIsTrue = false;
  } else {
    wrongname.innerHTML = "";
  }
  /////////////////////////////////////////////
  if (emailRegex.test(email.value.toLowerCase())) {
    wrongemail.innerHTML = "";
  } else {
    wrongemail.innerHTML = "pleaze enter a valid email";
    allIsTrue = false;
  }

  //
  ///////////////////////////////////////

  if (passwordRegex.test(password.value)) {
    wrongpass.innerHTML = "pleaze enter a valid password ";
    allIsTrue = false;
  } else {
    wrongpass.innerHTML = "";
  }

  /////////////////////////////////////////
  if (password.value === congpassword.value) {
    wrongconfirm.innerHTML = "";
  } else {
    wrongconfirm.innerHTML = "password not matched";
    allIsTrue = false;
  }

  if (allIsTrue === true) {
    localStorage.setItem(
      "userData",
      JSON.stringify({
        fullname: fullname.value,
        email: email.value,
        password: password.value,
      })
    );
    location.assign("/login/login.html");
  }
});
