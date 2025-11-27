<<<<<<< HEAD
function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let error = document.getElementById("error");

  // Name validation
  if (name === "") {
    error.textContent = "Name is required!";
    return false;
  }

  // Email pattern check
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    error.textContent = "Enter a valid email!";
    return false;
  }

  // Password length check
  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters!";
    return false;
  }

  // Password match check
  if (password !== confirmPassword) {
    error.textContent = "Passwords do not match!";
    return false;
  }

  error.textContent = "";
  alert("Registration Successful!");
  return true;
}
=======
let Name = "hii"
console.log(Name);
>>>>>>> js
