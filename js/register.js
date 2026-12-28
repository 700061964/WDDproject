const form = document.querySelector("#register-form");
const firstname = document.querySelector("#fname");
const lastname = document.querySelector("#lname");
const email = document.querySelector("#pemail");
const password = document.querySelector("#fpassword");
const cpassword = document.querySelector("#cpassword");
const message = document.querySelector("#form-message");

form.addEventListener("submit", function (event){
    event.preventDefault();
    const errors = [];

if (!email.value.includes("@")) {
    errors.push("Your email must contain @.");
}
if(firstname.value.trim() === "") {
    errors.push("Please enter your first name.");
}
if(lastname.value.trim() === ""){
    errors.push("Please enter your last name.");
}
if(password.value.length < 8){
    errors.push("Your password must be at least 8 characters");
}
if(cpassword.value !== password.value){
    errors.push("The two password must be the same");
}

if(errors.length > 0){
    message.textContent = errors.join("\n");
    message.className = "error";
}
else
{
    message.textContent = "Welcome", + fname.value.trim() + "! Your account is created.";
    message.className = "success";
}
});