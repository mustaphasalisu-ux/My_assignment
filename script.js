const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const schoolNameInput = document.getElementById("schoolName");
const courseInput = document.getElementById("course");
const formMessage = document.getElementById("formMessage");

const cardResult = document.getElementById("cardResult");
const cardStudentName = document.getElementById("cardStudentName");
const cardSchoolName = document.getElementById("cardSchoolName");
const cardCourse = document.getElementById("cardCourse");
const cardNumber = document.getElementById("cardNumber");

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentName = studentNameInput.value.trim();
    const schoolName = schoolNameInput.value.trim();
    const course = courseInput.value.trim();

    if (!studentName || !schoolName || !course) {
        formMessage.textContent = "Please fill in all required fields before generating your student card.";
        cardResult.hidden = true;
        return;
    }

    formMessage.textContent = "";

    cardStudentName.textContent = studentName;
    cardSchoolName.textContent = schoolName;
    cardCourse.textContent = course;
    cardNumber.textContent = "Card No: SC-2026";

    cardResult.hidden = false;
});
