// Key used to store and retrieve resume data in LocalStorage
const STORAGE_KEY = "resumeBuilderData";

// Main data object that holds everything the user types
let resumeData = {
  personal: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    summary: ""
  },
  skills: "",
  education: [],
  projects: [],
  experience: [],
  settings: {
    template: "classic",
    accentColor: "#2563eb",
    fontFamily: "Arial, Helvetica, sans-serif"
  }
};

// Save resume data to LocalStorage as a JSON string
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
}

// Load saved resume data from LocalStorage (if it exists)
function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed.personal) resumeData.personal = parsed.personal;
      if (typeof parsed.skills === "string") resumeData.skills = parsed.skills;
      if (Array.isArray(parsed.education)) resumeData.education = parsed.education;
      if (Array.isArray(parsed.projects)) resumeData.projects = parsed.projects;
      if (Array.isArray(parsed.experience)) resumeData.experience = parsed.experience;
      if (parsed.settings) resumeData.settings = parsed.settings;
    } catch (error) {
      // If stored data is corrupted, keep the default empty object
    }
  } else {
    // First visit: start with one empty card in each section
    resumeData.education.push({ degree: "", school: "", year: "", score: "" });
    resumeData.projects.push({ title: "", tech: "", description: "" });
    resumeData.experience.push({ role: "", company: "", duration: "", description: "" });
  }
}

// Apply template, accent color, and font settings to the page
function applySettings() {
  const preview = document.getElementById("resumePreview");
  const classicBtn = document.getElementById("classicTemplateBtn");
  const modernBtn = document.getElementById("modernTemplateBtn");
  const colorInput = document.getElementById("accentColorInput");
  const fontSelect = document.getElementById("fontSelect");

  // Update CSS variables
  document.documentElement.style.setProperty("--accent-color", resumeData.settings.accentColor);
  document.documentElement.style.setProperty("--resume-font", resumeData.settings.fontFamily);

  // Switch template class
  preview.className = "resume template-" + resumeData.settings.template;

  // Highlight active template button
  if (resumeData.settings.template === "modern") {
    modernBtn.classList.add("active");
    classicBtn.classList.remove("active");
  } else {
    classicBtn.classList.add("active");
    modernBtn.classList.remove("active");
  }

  // Sync toolbar inputs with saved values
  colorInput.value = resumeData.settings.accentColor;
  fontSelect.value = resumeData.settings.fontFamily;
}

// Helper function to create one labeled input or textarea inside dynamic cards
function createField(labelText, value, placeholder, isTextarea, isFullWidth, onChange) {
  const group = document.createElement("div");
  group.className = isFullWidth ? "form-group full-width" : "form-group";

  const label = document.createElement("label");
  label.textContent = labelText;

  const input = document.createElement(isTextarea ? "textarea" : "input");
  if (isTextarea) {
    input.rows = 2;
  } else {
    input.type = "text";
  }
  input.value = value || "";
  input.placeholder = placeholder;

  input.addEventListener("input", function () {
    onChange(input.value);
    updatePreview();
    saveData();
  });

  group.appendChild(label);
  group.appendChild(input);
  return group;
}

// Build Education form cards
function renderEducationForm() {
  const container = document.getElementById("educationList");
  container.innerHTML = "";

  for (let i = 0; i < resumeData.education.length; i++) {
    const item = resumeData.education[i];
    const card = document.createElement("div");
    card.className = "entry-item";

    const top = document.createElement("div");
    top.className = "entry-top";

    const heading = document.createElement("span");
    heading.textContent = "Education " + (i + 1);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn-remove";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      resumeData.education.splice(i, 1);
      renderEducationForm();
      updatePreview();
      saveData();
    });

    top.appendChild(heading);
    top.appendChild(removeBtn);

    const fields = document.createElement("div");
    fields.className = "entry-fields";

    fields.appendChild(createField("Degree / Course", item.degree, "e.g. B.Tech in CSE", false, false, function (val) {
      item.degree = val;
    }));
    fields.appendChild(createField("School / College", item.school, "e.g. ABC Engineering College", false, false, function (val) {
      item.school = val;
    }));
    fields.appendChild(createField("Year", item.year, "e.g. 2023 - 2027", false, false, function (val) {
      item.year = val;
    }));
    fields.appendChild(createField("CGPA / Percentage", item.score, "e.g. 8.7 CGPA", false, false, function (val) {
      item.score = val;
    }));

    card.appendChild(top);
    card.appendChild(fields);
    container.appendChild(card);
  }
}

// Build Project form cards
function renderProjectForm() {
  const container = document.getElementById("projectList");
  container.innerHTML = "";

  for (let i = 0; i < resumeData.projects.length; i++) {
    const item = resumeData.projects[i];
    const card = document.createElement("div");
    card.className = "entry-item";

    const top = document.createElement("div");
    top.className = "entry-top";

    const heading = document.createElement("span");
    heading.textContent = "Project " + (i + 1);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn-remove";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      resumeData.projects.splice(i, 1);
      renderProjectForm();
      updatePreview();
      saveData();
    });

    top.appendChild(heading);
    top.appendChild(removeBtn);

    const fields = document.createElement("div");
    fields.className = "entry-fields";

    fields.appendChild(createField("Project Name", item.title, "e.g. Resume Builder", false, false, function (val) {
      item.title = val;
    }));
    fields.appendChild(createField("Tech Stack", item.tech, "e.g. HTML, CSS, JavaScript", false, false, function (val) {
      item.tech = val;
    }));
    fields.appendChild(createField("Description", item.description, "Briefly describe what you built...", true, true, function (val) {
      item.description = val;
    }));

    card.appendChild(top);
    card.appendChild(fields);
    container.appendChild(card);
  }
}

// Build Experience form cards
function renderExperienceForm() {
  const container = document.getElementById("experienceList");
  container.innerHTML = "";

  for (let i = 0; i < resumeData.experience.length; i++) {
    const item = resumeData.experience[i];
    const card = document.createElement("div");
    card.className = "entry-item";

    const top = document.createElement("div");
    top.className = "entry-top";

    const heading = document.createElement("span");
    heading.textContent = "Experience " + (i + 1);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn-remove";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      resumeData.experience.splice(i, 1);
      renderExperienceForm();
      updatePreview();
      saveData();
    });

    top.appendChild(heading);
    top.appendChild(removeBtn);

    const fields = document.createElement("div");
    fields.className = "entry-fields";

    fields.appendChild(createField("Role / Position", item.role, "e.g. Web Dev Intern", false, false, function (val) {
      item.role = val;
    }));
    fields.appendChild(createField("Company / Organization", item.company, "e.g. Tech Solutions", false, false, function (val) {
      item.company = val;
    }));
    fields.appendChild(createField("Duration", item.duration, "e.g. Jun 2025 - Aug 2025", false, true, function (val) {
      item.duration = val;
    }));
    fields.appendChild(createField("Description", item.description, "Key tasks or achievements...", true, true, function (val) {
      item.description = val;
    }));

    card.appendChild(top);
    card.appendChild(fields);
    container.appendChild(card);
  }
}

// Fill the static inputs (personal details and skills) from saved data
function renderStaticInputs() {
  const personalFields = ["fullName", "jobTitle", "email", "phone", "location", "website", "summary"];

  for (let i = 0; i < personalFields.length; i++) {
    const fieldName = personalFields[i];
    document.getElementById(fieldName).value = resumeData.personal[fieldName] || "";
  }

  document.getElementById("skills").value = resumeData.skills || "";
}

// Helper to create one item block inside the resume preview
function createPreviewItem(title, rightText, subtitle, description) {
  const itemDiv = document.createElement("div");
  itemDiv.className = "resume-item";

  const headerDiv = document.createElement("div");
  headerDiv.className = "item-header";

  const titleSpan = document.createElement("span");
  titleSpan.className = "item-title";
  titleSpan.textContent = title;
  headerDiv.appendChild(titleSpan);

  if (rightText) {
    const dateSpan = document.createElement("span");
    dateSpan.className = "item-date";
    dateSpan.textContent = rightText;
    headerDiv.appendChild(dateSpan);
  }

  itemDiv.appendChild(headerDiv);

  if (subtitle) {
    const subtitleDiv = document.createElement("div");
    subtitleDiv.className = "item-subtitle";
    subtitleDiv.textContent = subtitle;
    itemDiv.appendChild(subtitleDiv);
  }

  if (description) {
    const descP = document.createElement("p");
    descP.className = "resume-text";
    descP.textContent = description;
    itemDiv.appendChild(descP);
  }

  return itemDiv;
}

// Update the entire live resume preview on the right
function updatePreview() {
  const p = resumeData.personal;

  // Name and role (show simple placeholder text if empty)
  document.getElementById("previewName").textContent = p.fullName.trim() || "Your Name";
  document.getElementById("previewTitle").textContent = p.jobTitle.trim() || "Your Title / Role";

  // Contact info
  const contactDiv = document.getElementById("previewContact");
  contactDiv.innerHTML = "";
  const contacts = [p.email, p.phone, p.location, p.website];

  for (let i = 0; i < contacts.length; i++) {
    const value = contacts[i].trim();
    if (value) {
      const span = document.createElement("span");
      span.textContent = value;
      contactDiv.appendChild(span);
    }
  }

  // Summary section
  const summarySection = document.getElementById("previewSummarySection");
  const summaryText = p.summary.trim();
  if (summaryText) {
    document.getElementById("previewSummary").textContent = summaryText;
    summarySection.style.display = "block";
  } else {
    summarySection.style.display = "none";
  }

  // Skills section
  const skillsSection = document.getElementById("previewSkillsSection");
  const skillsList = document.getElementById("previewSkillsList");
  skillsList.innerHTML = "";
  const skillParts = resumeData.skills.split(",");
  let hasSkills = false;

  for (let i = 0; i < skillParts.length; i++) {
    const skill = skillParts[i].trim();
    if (skill) {
      const tag = document.createElement("span");
      tag.className = "skill-tag";
      tag.textContent = skill;
      skillsList.appendChild(tag);
      hasSkills = true;
    }
  }
  skillsSection.style.display = hasSkills ? "block" : "none";

  // Education section
  const eduSection = document.getElementById("previewEducationSection");
  const eduList = document.getElementById("previewEducationList");
  eduList.innerHTML = "";
  let hasEducation = false;

  for (let i = 0; i < resumeData.education.length; i++) {
    const item = resumeData.education[i];
    const hasContent = item.degree.trim() || item.school.trim() || item.year.trim() || item.score.trim();
    if (hasContent) {
      eduList.appendChild(createPreviewItem(
        item.degree.trim() || "Degree",
        item.year.trim(),
        item.school.trim(),
        item.score.trim()
      ));
      hasEducation = true;
    }
  }
  eduSection.style.display = hasEducation ? "block" : "none";

  // Projects section
  const projectSection = document.getElementById("previewProjectsSection");
  const projectList = document.getElementById("previewProjectsList");
  projectList.innerHTML = "";
  let hasProjects = false;

  for (let i = 0; i < resumeData.projects.length; i++) {
    const item = resumeData.projects[i];
    const hasContent = item.title.trim() || item.tech.trim() || item.description.trim();
    if (hasContent) {
      projectList.appendChild(createPreviewItem(
        item.title.trim() || "Project",
        "",
        item.tech.trim(),
        item.description.trim()
      ));
      hasProjects = true;
    }
  }
  projectSection.style.display = hasProjects ? "block" : "none";

  // Experience section
  const expSection = document.getElementById("previewExperienceSection");
  const expList = document.getElementById("previewExperienceList");
  expList.innerHTML = "";
  let hasExperience = false;

  for (let i = 0; i < resumeData.experience.length; i++) {
    const item = resumeData.experience[i];
    const hasContent = item.role.trim() || item.company.trim() || item.duration.trim() || item.description.trim();
    if (hasContent) {
      expList.appendChild(createPreviewItem(
        item.role.trim() || "Role",
        item.duration.trim(),
        item.company.trim(),
        item.description.trim()
      ));
      hasExperience = true;
    }
  }
  expSection.style.display = hasExperience ? "block" : "none";
}

// Attach event listeners to static form inputs and toolbar buttons
function setupEventListeners() {
  const personalFields = ["fullName", "jobTitle", "email", "phone", "location", "website", "summary"];

  for (let i = 0; i < personalFields.length; i++) {
    const fieldName = personalFields[i];
    const input = document.getElementById(fieldName);

    input.addEventListener("input", function () {
      resumeData.personal[fieldName] = input.value;
      updatePreview();
      saveData();
    });
  }

  document.getElementById("skills").addEventListener("input", function (event) {
    resumeData.skills = event.target.value;
    updatePreview();
    saveData();
  });

  // Add buttons
  document.getElementById("addEducationBtn").addEventListener("click", function () {
    resumeData.education.push({ degree: "", school: "", year: "", score: "" });
    renderEducationForm();
    saveData();
  });

  document.getElementById("addProjectBtn").addEventListener("click", function () {
    resumeData.projects.push({ title: "", tech: "", description: "" });
    renderProjectForm();
    saveData();
  });

  document.getElementById("addExperienceBtn").addEventListener("click", function () {
    resumeData.experience.push({ role: "", company: "", duration: "", description: "" });
    renderExperienceForm();
    saveData();
  });

  // Template switch buttons
  document.getElementById("classicTemplateBtn").addEventListener("click", function () {
    resumeData.settings.template = "classic";
    applySettings();
    saveData();
  });

  document.getElementById("modernTemplateBtn").addEventListener("click", function () {
    resumeData.settings.template = "modern";
    applySettings();
    saveData();
  });

  // Accent color picker
  document.getElementById("accentColorInput").addEventListener("input", function (event) {
    resumeData.settings.accentColor = event.target.value;
    applySettings();
    saveData();
  });

  // Font switcher
  document.getElementById("fontSelect").addEventListener("change", function (event) {
    resumeData.settings.fontFamily = event.target.value;
    applySettings();
    saveData();
  });

  // PDF download button using browser print dialog
  document.getElementById("downloadPdfBtn").addEventListener("click", function () {
    window.print();
  });
}

// Start the app when the page finishes loading
function init() {
  loadData();
  applySettings();
  renderStaticInputs();
  renderEducationForm();
  renderProjectForm();
  renderExperienceForm();
  updatePreview();
  setupEventListeners();
}

init();
