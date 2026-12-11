const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        message.textContent = "Please fill in both fields.";
        return;
    }

    // Only the username is displayed.
    // The password is never sent or stored.
    message.textContent =
        "Demo submitted successfully! Password was not transmitted.";

    console.log("Demo username:", username);
    console.log("Demo password: [HIDDEN]");
    
    form.reset();
});
