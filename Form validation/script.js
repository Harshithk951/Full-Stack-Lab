function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let errorMessage = document.getElementById("error-message");

  errorMessage.innerHTML = "";

  
  if (name === "") {
    errorMessage.innerHTML = "Name is required";
    return false;
  }

  
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errorMessage.innerHTML = "Please enter a valid email";
    return false;
  }

 
  if (password.length < 6) {
    errorMessage.innerHTML = "Password must be at least 6 characters";
    return false;
  }

  
  alert("Form submitted successfully!");
  return true;
}