document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMessage = document.getElementById("error-message");
  
    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
      errorMessage.textContent = "Please enter a valid email.";
      return;
    }
  
    // Password validation
    if (password.length < 6) {
      errorMessage.textContent = "Password must be at least 6 characters.";
      return;
    }
  
    // If all good
    errorMessage.style.color = "green";
    errorMessage.textContent = "Login successful!";
    
    // Optional: redirect
    window.location.href = "test-options.html";
  });
  