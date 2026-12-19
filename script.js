
/* ==================================
   WEBSITE JAVASCRIPT
================================== */

// Display welcome message in console
window.addEventListener("load", function() {

    console.log("Welcome to My Personal Portfolio!");

});

// Resume printing function
function printResume() {

    window.print();

}

// Display current date on Bio-data page
window.addEventListener("DOMContentLoaded", function() {

    let dateElement = document.getElementById("currentDate");

    if (dateElement) {

        let today = new Date();

        let date = today.toLocaleDateString("en-IN");

        dateElement.innerHTML = date;

    }

});

// Navigation link active highlighting
let currentPage = window.location.pathname.split("/").pop();

let navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});
