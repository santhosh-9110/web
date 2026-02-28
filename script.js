// Contact Form API Integration

document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");

    form.addEventListener("submit", async function (e) {
        e.preventDefault(); // Prevent page refresh

        formStatus.textContent = "Sending message...";
        formStatus.style.color = "blue";

        const formData = {
            name: document.querySelector("#name").value,
            email: document.querySelector("#email").value,
            message: document.querySelector("#message").value
        };

        try {
            const response = await fetch("http://localhost:5000/send-message", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                formStatus.textContent = "Thank you! Your message has been sent successfully.";
                formStatus.style.color = "green";
                form.reset();
            } else {
                formStatus.textContent = data.error || "Oops! Something went wrong.";
                formStatus.style.color = "red";
            }
        } catch (error) {
            console.error("Error:", error);
            formStatus.textContent = "Unable to connect to the server. Is the backend running?";
            formStatus.style.color = "red";
        }
    });
});
