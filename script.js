const form = document.getElementById("contactForm");
const statusText = document.getElementById("status");

form.addEventListener("submit", async function (event) {
    event.preventDefault(); // stop page reload
    statusText.textContent = "Sending...";

    // 1. Read the values
    const data = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        message: document.getElementById("message").value.trim(),
    };

    try {
        // 2. Send them to the server
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        // 3. Show the result
        if (response.ok) {
            statusText.textContent = "Message sent!";
            form.reset();
        } else {
            statusText.textContent = "Failed to send.";
        }
    } catch (error) {
        console.error(error);
        statusText.textContent = "Network error.";
    }
});