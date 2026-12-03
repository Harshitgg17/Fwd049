
// Get HTML elements
const category = document.getElementById("doubtCategory");
const subject = document.getElementById("doubtSubject");
const doubtText = document.getElementById("doubtText");
const postButton = document.getElementById("postdoubtbtn");

const sheetForm = document.getElementById("sheetForm");
const hiddenFrame = document.getElementById("hiddenFrame");

// Paste your deployed Google Apps Script URL here
const scriptURL = "https://script.google.com/macros/s/AKfycbwJpEFGZHgjrnEypE2Z3HstAU6Hc5WDtAlI2DSl0KKJQL3mm8_w8xe2pdP3cwvTnMQQ/exec";

// Academic subjects
const academicOptions = [
    "Computer Programming",
    "Web Development",
    "English",
    "Mathematics",
    "EEE"
];

// Non-academic subjects
const nonAcademicOptions = [
    "Hostel",
    "Classroom",
    "Mess",
    "Campus",
    "Technology",
    "Hobbies",
    "Personal / Everyday Life"
];

// Change subjects according to category
category.addEventListener("change", function () {

    subject.innerHTML = "";

    let options = category.value === "academic"
        ? academicOptions
        : nonAcademicOptions;

    options.forEach(function (item) {

        const option = document.createElement("option");

        option.value = item;
        option.textContent = item;

        subject.appendChild(option);

    });

});

// Track submission
let waitingForResponse = false;

// Handle Google Apps Script response
hiddenFrame.addEventListener("load", function () {

    if (waitingForResponse) {

        waitingForResponse = false;

        postButton.disabled = false;
        postButton.textContent = "🚀 Post My Doubt";

        alert("Your doubt has been sent! Please check your Google Sheet.");

        doubtText.value = "";

    }

});

// Handle Post My Doubt button
postButton.addEventListener("click", function () {

    const question = doubtText.value.trim();

    if (question === "") {
        alert("Please write your doubt first!");
        return;
    }

    if (!scriptURL.startsWith("https://script.google.com/")) {
        alert("Please enter your correct Google Apps Script URL.");
        return;
    }

    if (waitingForResponse) {
        return;
    }

    // Prepare the form
    sheetForm.action = scriptURL;

    document.getElementById("sheetCategory").value =
        category.value;

    document.getElementById("sheetSubject").value =
        subject.value;

    document.getElementById("sheetQuestion").value =
        question;

    // Submit the doubt
    waitingForResponse = true;

    postButton.disabled = true;
    postButton.textContent = "Submitting...";

    sheetForm.submit();

});
