/* =====================================
   SKILLBRIDGE - CLASSROOM JAVASCRIPT
===================================== */

// 1. AVAILABLE COURSES

let courses = [
    "English Speaking",
    "CSS",
    "JavaScript",
    "Python",
    "Java",
    "C Programming"
];


// 2. SELECTED COURSE

let selectedCourse = "English Speaking";


// 3. FIND HTML ELEMENT

function getElement(id) {
    return document.getElementById(id);
}


// 4. CREATE COURSE SECTION

function createCourseSection() {

    let courseBox = getElement("courseList");

    if (courseBox) {
        return courseBox;
    }

    let headings = document.querySelectorAll("h1, h2, h3");

    let courseHeading = null;

    headings.forEach(function(heading) {

        if (
            heading.innerText.toLowerCase().includes("explore free courses")
        ) {
            courseHeading = heading;
        }

    });

    if (!courseHeading) {
        return null;
    }

    courseBox = document.createElement("div");

    courseBox.id = "courseList";

    courseHeading.insertAdjacentElement("afterend", courseBox);

    return courseBox;
}


// 5. DISPLAY COURSES

function showCourses() {

    let courseBox = createCourseSection();

    if (!courseBox) {
        console.log("Explore Free Courses heading not found.");
        return;
    }

    courseBox.innerHTML = "";

    courseBox.style.display = "grid";
    courseBox.style.gridTemplateColumns =
        "repeat(auto-fit, minmax(130px, 1fr))";
    courseBox.style.gap = "15px";
    courseBox.style.margin = "25px 0";


    courses.forEach(function(course) {

        let button = document.createElement("button");

        button.innerText = course;

        button.style.padding = "18px";
        button.style.borderRadius = "10px";
        button.style.border = "1px solid #ddd";
        button.style.cursor = "pointer";
        button.style.fontSize = "16px";
        button.style.fontWeight = "bold";

        button.style.backgroundColor =
            course === selectedCourse ? "#d94f83" : "#ffffff";

        button.style.color =
            course === selectedCourse ? "white" : "#333333";


        button.onclick = function() {

            selectCourse(course);

        };

        courseBox.appendChild(button);

    });

}


// 6. SELECT COURSE

function selectCourse(courseName) {

    selectedCourse = courseName;

    showCourses();

    showLessons();

    alert(courseName + " course selected successfully!");

}


// 7. SHOW LESSONS

function showLessons() {

    let lessonBox = getElement("lessonContent");

    if (!lessonBox) {
        return;
    }

    lessonBox.innerHTML =
        "<h3>" + selectedCourse + "</h3>" +
        "<p>You selected " + selectedCourse + " course.</p>" +
        "<p>Start learning your lessons!</p>";

}


// 8. START LEARNING

function startLearning() {

    alert("Your learning journey starts now!");

}


// 9. REVISION TEST

function revisionTest() {

    alert("Revision test is taken!");

}


// 10. DOWNLOAD STUDY NOTES

function downloadNotes() {

    alert("Sample study notes downloaded!");

}


// 11. SAVE DETAILS

function saveDetails() {

    alert("Saved successfully!");

}


// 12. SEARCH COURSES

function searchCourses() {

    let searchBox = getElement("search");

    if (!searchBox) {
        return;
    }

    let value = searchBox.value.toLowerCase();

    let buttons = document.querySelectorAll("#courseList button");

    buttons.forEach(function(button) {

        if (button.innerText.toLowerCase().includes(value)) {

            button.style.display = "block";

        } else {

            button.style.display = "none";

        }

    });

}


// 13. CLEAR SEARCH

function clearSearch() {

    let searchBox = getElement("search");

    if (searchBox) {

        searchBox.value = "";

        searchCourses();

        alert("Search cleared!");

    }

}


// 14. EXPLORE COURSES

function exploreCourses() {

    let headings = document.querySelectorAll("h1, h2, h3");

    headings.forEach(function(heading) {

        if (
            heading.innerText.toLowerCase().includes("explore free courses")
        ) {

            heading.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}


// 15. CONTACT FORM

function sendMessage() {

    let name = getElement("name");
    let email = getElement("email");
    let message = getElement("message");

    if (!name || !email || !message) {
        alert("Contact form fields not found!");
        return;
    }

    if (
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        message.value.trim() === ""
    ) {

        alert("Please fill all the fields!");

    } else {

        alert("Your message sent successfully!");

        name.value = "";
        email.value = "";
        message.value = "";

    }

}


// 16. SCROLL TO TOP

function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 17. CURRENT YEAR

function showYear() {

    let year = getElement("year");

    if (year) {

        year.innerText = new Date().getFullYear();

    }

}


// 18. BUTTON CLICK EVENTS

document.addEventListener("click", function(event) {

    let button = event.target.closest("button, input[type='button']");

    if (!button) {
        return;
    }

    let text = (
        button.innerText || button.value || ""
    ).trim().toLowerCase();

    let id = button.id.toLowerCase();


    // Revision Test

    if (
        text.includes("revision test") ||
        id.includes("revision")
    ) {

        event.preventDefault();
        event.stopImmediatePropagation();

        revisionTest();

        return;
    }


    // Download Sample

    if (
        text.includes("download") ||
        id.includes("download")
    ) {

        event.preventDefault();
        event.stopImmediatePropagation();

        downloadNotes();

        return;
    }


    // Save Button

    if (
        text === "save" ||
        id.includes("save")
    ) {

        event.preventDefault();
        event.stopImmediatePropagation();

        saveDetails();

        return;
    }


    // Start Learning

    if (text.includes("start learning")) {

        event.preventDefault();

        startLearning();

        return;
    }

});


// 19. FORM SUBMISSION

document.addEventListener("submit", function(event) {

    if (event.target.id === "contactForm") {

        event.preventDefault();

        sendMessage();

    }

});


// 20. PAGE LOADING

document.addEventListener("DOMContentLoaded", function() {

    showCourses();

    showLessons();

    showYear();

    console.log("SkillBridge loaded successfully!");

});
// Available Courses
let certificateCourses = [
    "English Speaking",
    "CSS",
    "JavaScript",
    "Python",
    "Java",
    "C Programming"
];

// Show Courses in Dropdown
function showCertificateCourses() {

    let dropdown = document.getElementById("certificateCourses");

    dropdown.innerHTML = "";

    certificateCourses.forEach(function(course) {

        let option = document.createElement("option");

        option.value = course;
        option.textContent = course;

        dropdown.appendChild(option);

    });

}

// Select Course
function selectCertificateCourse() {

    let dropdown = document.getElementById("certificateCourses");

    alert(dropdown.value + " course selected!");

}

// Load Courses
document.addEventListener("DOMContentLoaded", function() {

    showCertificateCourses();

});

// 21. FINAL MESSAGE

console.log("Welcome to SkillBridge!");

console.log("Learn new skills for free!");