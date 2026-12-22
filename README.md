# Resume Builder

A simple, beginner-friendly web app for building and downloading a clean resume directly in the browser. Built using only HTML, CSS, and Vanilla JavaScript for the SSE Web Development assignment.

## Features

- **Resume Form:** Enter personal details, summary, skills, education, projects, and experience.
- **Multiple Entries:** Dynamically add and remove education, project, and experience entries.
- **Live Preview:** Updates instantly as you type (form on the left, preview on the right on desktop).
- **Two Templates:** Switch between **Classic** (single-column) and **Modern** (colored header with two-column sidebar) with one click.
- **Customization:** Change the accent color and font (Sans-Serif, Serif, or Monospace).
- **PDF Download:** Uses browser print CSS (`@media print`) formatted cleanly for A4 pages so only the resume prints.
- **Auto-Save:** Stores all data and design settings in browser `localStorage` so nothing is lost on refresh.
- **Responsive Design:** Adapts cleanly to both desktop and mobile screens.

## Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, CSS Variables, Media Queries, Print CSS)
- Vanilla JavaScript (DOM Manipulation, Events, LocalStorage)

## Project Structure

```text
.
├── index.html   # Page structure and form/preview layout
├── style.css    # Styling, templates, responsive rules, and A4 print CSS
├── script.js    # Live preview, add/remove entries, settings, and LocalStorage
└── README.md    # Project overview and setup instructions
```

## How to Run Locally

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser (no server or installation required).

## Exporting as PDF

1. Click **Download PDF** in the top bar.
2. Select **Save as PDF** as the destination and **A4** as the paper size.
3. Turn on **Background graphics** so colors in the Modern template and skill tags appear in the PDF.

## Live Demo

_Add your GitHub Pages URL here after deploying:_
`https://<your-username>.github.io/<repo-name>/`
