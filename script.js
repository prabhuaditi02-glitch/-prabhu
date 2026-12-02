// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===

const MY_NAME = "Aditi Ganesh Prabhu";
const MY_BRANCH = "1st Year engineering cse(data science)";
const MY_BIO = "Want improve my skills in Web development";

const THEME_COLOR = "#f59e0b";
const BACKGROUND_COLOR = "#090d16";
const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/";
const LINKEDIN_URL = "https://www.linkedin.com/";

const SKILLS = ["HTML5", "CSS3", "JavaScript", "Git & GitHub", "VS Code", "REST APIs"];

const HOBBIES = [
  "🏏 Cricket",
  "♟️ Chess",
  "🎨 Poster Design",
  "🤖 Robotics & Tinkering",
  "🎵 Music"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// === PAGE CODE BELOW: NO NEED TO EDIT ===

const root = document.documentElement;

root.style.setProperty("--theme-color", THEME_COLOR);
root.style.setProperty("--background-color", BACKGROUND_COLOR);
root.style.setProperty("--card-color", CARD_COLOR);

document.querySelector('meta[name="theme-color"]').content = BACKGROUND_COLOR;

document.getElementById("name").textContent = MY_NAME;
document.getElementById("branch").textContent = MY_BRANCH;
document.getElementById("bio").textContent = MY_BIO;
document.getElementById("footer-name").textContent = MY_NAME;

const skillsList = document.getElementById("skills-list");

SKILLS.forEach(function (skill) {
  const item = document.createElement("span");
  item.className = "skill-card";
  item.textContent = skill;
  skillsList.appendChild(item);
});

const projectsList = document.getElementById("projects-list");

PROJECTS.forEach(function (project, index) {
  const parts = project.split("|");
  const title = parts[0] ? parts[0].trim() : "Untitled project";
  const description = parts[1] ? parts.slice(1).join("|").trim() : "";

  const card = document.createElement("article");
  card.className = "project-card";

  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const heading = document.createElement("h3");
  heading.textContent = title;

  const details = document.createElement("p");
  details.textContent = description;

  card.append(number, heading, details);
  projectsList.appendChild(card);
});

const hobbiesList = document.getElementById("hobbies-list");

function addHobbyCard(hobby) {
  const trimmedHobby = hobby.trim();

  if (!trimmedHobby) {
    return;
  }

  const firstSpace = trimmedHobby.indexOf(" ");
  let emoji = "✨";
  let label = trimmedHobby;

  if (firstSpace > 0) {
    emoji = trimmedHobby.slice(0, firstSpace);
    label = trimmedHobby.slice(firstSpace + 1).trim() || trimmedHobby;
  }

  const card = document.createElement("article");
  card.className = "hobby-card";

  const icon = document.createElement("span");
  icon.className = "hobby-emoji";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = emoji;

  const name = document.createElement("span");
  name.className = "hobby-name";
  name.textContent = label;

  card.append(icon, name);
  hobbiesList.appendChild(card);
}

HOBBIES.forEach(addHobbyCard);

document.getElementById("hobby-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const input = document.getElementById("hobby-input");
  addHobbyCard(input.value);
  input.value = "";
  input.focus();
});

const githubLink = document.getElementById("github-link");
const linkedinLink = document.getElementById("linkedin-link");

githubLink.href = GITHUB_URL;
linkedinLink.href = LINKEDIN_URL;

[githubLink, linkedinLink].forEach(function (link) {
  if (link.href === window.location.href + "#") {
    link.removeAttribute("href");
  }
});

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});