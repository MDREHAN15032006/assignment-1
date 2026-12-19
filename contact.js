
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" ||
        subject === "" || message === "") {

        alert("Please fill in all the fields.");
        return;
    }

    let receiver = "your-email@example.com";

    let body = "Name: " + name +
               "\nEmail: " + email +
               "\n\nMessage:\n" + message;

    let mailURL = "mailto:" + receiver +
                  "?subject=" + encodeURIComponent(subject) +
                  "&body=" + encodeURIComponent(body);

    document.getElementById("formMessage").innerText =
        "Opening your email application...";

    window.location.href = mailURL;

});
