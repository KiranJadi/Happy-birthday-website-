# Happy Birthday Mini Website

A polished, interactive birthday website created with HTML, CSS, and JavaScript. It guides the recipient through a cheerful welcome, a collection of birthday wishes, and a final gallery of treasured memories.

## Live Demo

Visit the deployed website:

<https://kiranjadi.github.io/Happy-birthday-website-/>

## Website Journey

1. **Welcome page** - A typewriter greeting with floating hearts and a soft animated background.
2. **Birthday wishes** - Four memorable wishes are revealed one at a time with a progress indicator.
3. **Memory gallery** - A refined final page presents favorite photos and a birthday message.

## Features

- Responsive layouts for desktop, tablet, and mobile
- GSAP-powered entrance and transition animations
- Custom cursor and floating celebration elements
- Interactive wish reveal cards
- Progress indicator for the birthday wishes
- Animated memory gallery
- Confetti celebration button
- Reduced-motion support for accessibility

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- [GSAP](https://gsap.com/) for animations
- Google Fonts

## Project Structure

```text
HappyBirthdayGF/
├── index.html       # Welcome page
├── style.css        # Welcome page styles
├── script.js        # Welcome page animations
├── cause.html       # Birthday wishes page
├── cause.css        # Birthday wishes styles
├── cause.js         # Wishes and page-transition logic
├── last.html        # Memory gallery and final message
├── d1.jpg           # Memory image
├── d2.jpg           # Memory image
├── d3.jpg           # Memory image
├── d4.jpg           # Additional memory image
├── gif1.gif         # Animated wish decoration
└── gif2.gif         # Animated wish decoration
```

## Run Locally

No build tools or package installation are required.

### Option 1: VS Code Live Server

1. Open the project in VS Code.
2. Install the **Live Server** extension.
3. Open `index.html`.
4. Select **Go Live** from the VS Code status bar.

### Option 2: Python

From the project directory, run:

```bash
python -m http.server 4173
```

Then open:

<http://localhost:4173/>

## Customize

- Edit the names and greeting text in `index.html` and `script.js`.
- Update the birthday wishes in the `reasons` array in `cause.js`.
- Replace `d1.jpg`, `d2.jpg`, `d3.jpg`, and `d4.jpg` with personal photos.
- Replace `gif1.gif` and `gif2.gif` with preferred animated decorations.
- Adjust colors and visual styles in `style.css`, `cause.css`, or the internal styles in `last.html`.

## Deployment

This project can be hosted with GitHub Pages:

1. Push the project to the repository's default branch.
2. Open **Settings > Pages** in the GitHub repository.
3. Choose **Deploy from a branch**.
4. Select the default branch and `/ (root)` folder.
5. Save the settings and wait for GitHub Pages to publish the site.
