document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login1form"); // login form

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.querySelector("input[type='text']").value.trim();
    const password = form.querySelector("input[type='password']").value.trim();

    if (!email || !password) {
      alert("Please fill in both email and password.");
      return;
    }

    // Dummy credentials
    if (email === "user@example.com" && password === "password123") {
      alert("Login successful!");
      window.location.href = "neetscience.html"; // Redirect to NEET exam page
    } else {
      alert("Invalid email or password.");
    }
  });
});
