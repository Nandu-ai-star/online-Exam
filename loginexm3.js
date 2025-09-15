document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login3form"); // Correct form ID

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent default form submission

    // Get email and password values
    const email = form.querySelector("input[type='text']").value.trim();
    const password = form.querySelector("input[type='password']").value.trim();

    if (!email || !password) {
      alert("Please fill in both email and password.");
      return;
    }

    // Dummy login logic (you can update with real logic)
    if (email === "user@example.com" && password === "password123") {
      alert("Login successful!");
      window.location.href = "mockeng.html"; // Redirect to your exam page
    } else {
      alert("Invalid email or password.");
    }
  });
});
