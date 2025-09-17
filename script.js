const form = document.getElementById("myForm");
const nameInput = document.getElementById("fname");
const email = document.getElementById("email");

const age = document.getElementById("age");
// const nameError = document.getElementById('nameError');
// const succesMessage = document.getElementById('successMessage');

const result = document.createElement("p");
form.appendChild(result);

form.onsubmit = (event) => {
  event.preventDefault();

  const nameValue = nameInput.value.trim();
  const emailValue = email.value.trim();
  const ageValue = age.value.trim();

  // Clear previous messages
  result.innerHTML = "";

  if (nameValue === "") {
    result.innerHTML = "Name is required.";
    result.style.color = "red";
    // showError.textContent = "Name is required.";
    return false;
  }

  if (ageValue < 18) {
    result.innerHTML = "Age must be at least 18.";
    result.style.color = "red";
    return false;
  }

  if (nameValue.length < 2) {
    result.innerHTML = "Name must be atleast 2 character long.";
    result.style.color = "red";

    return false;
  }

  if (!/^[a-zA-Z]+$/.test(nameValue)) {
    result.innerHTML = "Name must contain only letters.";
    result.style.color = "red";
    return false;
  }

  const emailat = "@";
  const emaildot = ".";

  if (emailValue === "") {
    result.innerHTML = `Please input an email format.`;
    result.style.color = "red";
    return false;
  } else if (!emailValue.includes("@")) {
    result.innerHTML = `Please input ${emailat} correct email format.`;
    result.style.color = "red";
    return false;
  } else if (!emailValue.includes(".")) {
    result.innerHTML = `Please input ${emaildot} correct email format.`;
    result.style.color = "red";
    return false;
  }

  result.innerHTML = "Form Submitted Successfully!";
  result.style.color = "green";

  // const showError = (message) => {
  //     nameError.textContent = message;
  //     nameError.style.display = "block";
  // }

  console.log("Form Data :", nameValue, emailValue);
};

//Question 1

// Question 2
// write an if statement for a school grading system
// 85 - 100 = A
// 70 - 85 = B
//65 - 70 = C
// 50 - 65 = D
// 0 - 49 = F
