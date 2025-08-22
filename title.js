const titles = [
    "Web Developer",
    "Backend Developer",
    "Problem Solver",
    "Solution Architect"
];

let currentTitleIndex = 0;

function updateTitle() {
    document.title = titles[currentTitleIndex];
    currentTitleIndex = (currentTitleIndex + 1) % titles.length;
}

setInterval(updateTitle, 2000);

window.onload = function() {
    document.title = titles[0];
}; 