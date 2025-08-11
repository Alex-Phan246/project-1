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
      sendData("/signup", {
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
      sendData("/login", {
        email: email.value,
        password: password.value,
      });
    }
  }
});

const handleSignup = (data) => {
  try {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find(user => user.email === data.email);
    
    if (existingUser) {
      showFormError("Email already exists");
      loader.style.display = "none";
      return;
    }
    
    const newUser = {
      id: generateUserId(),
      name: data.name,
      email: data.email,
      password: data.password,
      seller: false,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showNotification('Registration successful! Please login.');
    setTimeout(() => {
      // Redirect to login page rather than auto-login
      const currentUrl = encodeURIComponent('/pages/index.html');
      location.href = `/pages/login.html?redirect=${currentUrl}`;
    }, 1000);
    
  } catch (error) {
    console.error('Error during signup:', error);
    showFormError('Error during registration');
    loader.style.display = "none";
  }
};

const handleLogin = (data) => {
  try {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === data.email && u.password === data.password);
    
    if (user) {
      sessionStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      const urlParams = new URLSearchParams(window.location.search);
      const redirectUrl = urlParams.get('redirect') || '/pages/index.html';
      
      showNotification('Login successful!');
      setTimeout(() => {
        location.href = redirectUrl;
      }, 1000);
    } else {
      showFormError("Invalid email or password");
      loader.style.display = "none";
    }
  } catch (error) {
    console.error('Error during login:', error);
    showFormError('Error during login');
    loader.style.display = "none";
  }
};

const generateUserId = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `user_${timestamp}_${random}`;
};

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
