// Sample course data
const courses = [
    {
        id: 1,
        title: "HTML Basics",
        lessons: ["Introduction", "Elements", "Attributes", "Forms"],
        completed: false
    },
    {
        id: 2,
        title: "CSS Fundamentals",
        lessons: ["Selectors", "Box Model", "Flexbox", "Grid"],
        completed: false
    },
    {
        id: 3,
        title: "JavaScript Essentials",
        lessons: ["Variables", "Functions", "DOM Manipulation", "Events"],
        completed: false
    }
];

// DOM elements
const coursesContainer = document.getElementById("courses");
const courseDetailSection = document.getElementById("course-detail");
const courseListSection = document.getElementById("course-list");
const courseTitle = document.getElementById("course-title");
const lessonsList = document.getElementById("lessons-list");
const completeBtn = document.getElementById("complete-btn");
const completionMsg = document.getElementById("completion-msg");
const backBtn = document.getElementById("back-btn");

// Display course list
function displayCourses() {
    coursesContainer.innerHTML = "";
    courses.forEach(course => {
        const div = document.createElement("div");
        div.className = "course-item";
        div.textContent = course.title;
        div.onclick = () => showCourseDetail(course.id);
        coursesContainer.appendChild(div);
    });
}

// Show course details
function showCourseDetail(courseId) {
    const course = courses.find(c => c.id === courseId);
    courseListSection.classList.add("hidden");
    courseDetailSection.classList.remove("hidden");

    courseTitle.textContent = course.title;
    lessonsList.innerHTML = "";
    course.lessons.forEach(lesson => {
        const li = document.createElement("li");
        li.textContent = lesson;
        lessonsList.appendChild(li);
    });

    completionMsg.textContent = course.completed ? "✅ Course Completed!" : "";
    completeBtn.onclick = () => markCompleted(course.id);
}

// Mark course as completed
function markCompleted(courseId) {
    const course = courses.find(c => c.id === courseId);
    course.completed = true;
    completionMsg.textContent = "✅ Course Completed!";
}

// Back to course list
backBtn.onclick = () => {
    courseDetailSection.classList.add("hidden");
    courseListSection.classList.remove("hidden");
}

// Initial load
displayCourses();
