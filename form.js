const name1 = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const age = document.getElementById("age");
const terms = document.getElementById("terms");
const country = document.getElementById("country");
const date = document.getElementById("date");
const file = document.getElementById("file");
const submitBtn = document.getElementById("submit");
const resetBtn = document.getElementById("reset");
const error1 = document.getElementById("nameError")
const error2 = document.getElementById("erroremail")
const error3 = document.getElementById("wrongpassword")
const error4 = document.getElementById("wrongage")
const error5 = document.getElementById("notaccept")
const error6 = document.getElementById("pastdate")
const error7 = document.getElementById("Uploadfile")


submitBtn.addEventListener("click", function () {

if (name1.value.length <= 3) {
error1.textContent = "Name must be more than 3 characters.";
  error1.classList.remove("valid");
  error1.classList.add("invalid");
} 
else {
error1.textContent = "";
  error1.classList.remove("invalid");
  error1.classList.add("valid");
}

const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if (!emailPattern.test(email.value)) {
  error2.textContent = "Please enter a valid email address.";
  error2.classList.remove("valid");
  error2.classList.add("invalid");
} else {
  error2.textContent = "Valid";
  error2.classList.remove("invalid");
  error2.classList.add("valid");
}
if (password.value.length < 6) {
  error3.textContent = "Password must be at least 6 characters long.";
  error3.classList.remove("valid");
  error3.classList.add("invalid");
} 
else if (!/[A-Z]/.test(password.value)) {
  error3.textContent = "Password must contain at least one uppercase letter.";
  error3.classList.remove("valid");
  error3.classList.add("invalid");
} 
else if (!/[0-9]/.test(password.value)) {
  error3.textContent = "Password must contain at least one number.";
  error3.classList.remove("valid");
  error3.classList.add("invalid");
} 
else {
  error3.textContent = "Password looks good!";
  error3.classList.remove("invalid");
  error3.classList.add("valid");
}



if (age.value < 1){
    error4.textContent = "age must be in positive number";
      error4.classList.remove("valid");
  error4.classList.add("invalid");
}
else {
error4.textContent = "";
  error4.classList.remove("invalid");
  error4.classList.add("valid");
}

if (!terms.checked) {
  error5.textContent = "You must accept the Terms and Conditions.";
  error5.classList.remove("valid");
  error5.classList.add("invalid");
} else {
  error5.textContent = ""; 
  error5.classList.remove("invalid");
  error5.classList.add("valid");
}

const today = new Date();
today.setHours(0, 0, 0, 0);
const selectedDate = new Date(date.value);

if (selectedDate < today) {
  error6.textContent = "Date cannot be in the past.";
    error6.classList.remove("valid");
  error6.classList.add("invalid");
} 
else if (isNaN(selectedDate)) {
  error6.textContent = "Please select a valid date.";
    error6.classList.remove("valid");
  error6.classList.add("invalid");
} 
else {
  error6.textContent = "";
    error6.classList.remove("invalid");
  error6.classList.add("valid");
}

if (file.files.length === 0) {
  error7.textContent = "Please upload an image file.";
  error7.classList.remove("valid");
  error7.classList.add("invalid");
} 
else {
  const fileName =  file.files[0].name.toLowerCase();

  if (fileName.endsWith(".jpg") || fileName.endsWith(".jpeg") || 
      fileName.endsWith(".png") || fileName.endsWith(".gif")) {
    error7.textContent = "";
      error7.classList.remove("invalid");
  error7.classList.add("valid");
  } 
  else {
    error7.textContent = "Only JPG, PNG, or GIF files are allowed.";
    file.value = ""; 
      error7.classList.remove("valid");
  error7.classList.add("invalid");
  }
}
});


resetBtn.addEventListener("click", function () {
  document.querySelector("form").reset();
  error1.textContent = "";
  error2.textContent = "";
  error3.textContent = "";
  error4.textContent = "";
  error5.textContent = "";
  error6.textContent = "";
  error7.textContent = "";
});