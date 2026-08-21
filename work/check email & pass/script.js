const listOfEmailAndPasswords = [
  { email: "abc@gmail.com", password: "one" },
  { email: "xyz@gmail.com", password: "two" },
  { email: "rst@gmail.com", password:"three" }
];

function checkIfEmailExists(email) {
  for (let i = 0; i < listOfEmailAndPasswords.length; i++) {
    if (listOfEmailAndPasswords[i].email === email) {
      return true;
    }
  }
  return false;
}

function checkIfPasswordIsCorrect(email, password) {
  for (let i = 0; i < listOfEmailAndPasswords.length; i++) {
    if (listOfEmailAndPasswords[i].email === email) {
      if (listOfEmailAndPasswords[i].password === password) {
        return true;
      }
    }
  }
  return false;
}

function login() {
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  const errorMsg = document.querySelector("#errorMsg");

  if (checkIfEmailExists(email)) {
    if (checkIfPasswordIsCorrect(email, password)) {
      errorMsg.innerHTML = "Login successful";
    } else {
      errorMsg.innerHTML = "Incorrect password";
    }
  } else {
    errorMsg.innerHTML = "Invalid username or password";
  }
}