window.onload = () => {
  if (sessionStorage.user) {
    user = JSON.parse(sessionStorage.user);
    if (user.email) {
      location.replace("/pages/index.html");
    }
  }
};

let formBtn = document.querySelector(".submit-btn");
let loader = document.querySelector(".loader");

formBtn.addEventListener("click", () => {
  let fullname = document.querySelector("#name") || null;
  let email = document.querySelector("#email");
  let password = document.querySelector("#password");
  let confirmPassword = document.querySelector("#confirm-password") || null;
  let tac = document.querySelector("#tc") || null;

  if (fullname != null) {
    if (fullname.value.length < 5) {
      showFormError("name must be 4 letters long");
    } else if (!email.value.length) {
      showFormError("enter your email");
    } else if (password.value.length < 8) {
      showFormError("password must be at least 8 characters long");
    } else if (
      confirmPassword === null ||
      password.value !== confirmPassword.value
    ) {
      showFormError("passwords do not match");
    } else if (confirmPassword.value.length < 8) {
      showFormError("confirm password must be at least 8 characters long");
    } else if (!tac.checked) {
      showFormError("you must agree to our terms and condition");
    } else {
      loader.style.display = "block";
      processSignup({
        name: fullname.value,
        email: email.value,
        password: password.value,
        tac: tac.checked,
      });
    }
  } else {
    if (!email.value.length || !password.value.length) {
      showFormError("fill all the inputs");
    } else {
      loader.style.display = "block";
      processLogin({
        email: email.value,
        password: password.value,
      });
    }
  }
});

const showFormError = (message) => {
  const errorDiv = document.querySelector('.error');
  if (errorDiv) {
    errorDiv.innerHTML = `<p>${message}</p>`;
    errorDiv.style.display = 'block';
    setTimeout(() => {
      errorDiv.style.display = 'none';
    }, 3000);
  }
};

const showNotification = (message) => {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 15px 20px;
    border-radius: 5px;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
};
