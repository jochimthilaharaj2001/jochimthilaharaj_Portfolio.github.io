# Jochim Thilaharaj — Dark Bento Portfolio

A responsive portfolio built with HTML, CSS and vanilla JavaScript. No installation, framework, or build process is required.

## Preview

Open `index.html`, or serve the folder with `python -m http.server 3000` and visit `http://localhost:3000`. A local server is recommended for SVG sprite icons and clipboard functionality.

## Design

Dark asymmetric bento cards, lime accents, a three-part desktop hero with the original portrait, stacked project previews, and a consistent card language across About, Projects, Skills, Education and Contact.

The supplied text brief guided the redesign. The referenced design image was not present in the attachments, so exact image matching has not been verified.

Fonts: Space Grotesk, Inter and JetBrains Mono via Google Fonts, with local system fallbacks. SVG technology icons are stored locally in `assets/icons` and sourced from Devicon v2.16.0. Devicon artwork is provided under its MIT license; individual brand marks remain their owners’ trademarks.

## Interactions

- Sticky navigation, active section indicator and mobile menu.
- Project dialogs with keyboard focus containment, Escape dismissal and focus restoration.
- Card spotlight, restrained pointer tilt, magnetic primary buttons and screenshot hover effects.
- Scroll reveals, progress indicator, back-to-top and role typing.
- Seamless technology strip with explicit pause, hover pause and focus pause.
- Copy email with clipboard fallback and feedback.
- Reduced-motion preferences disable animated effects. Pointer effects are disabled on touch devices.

## Content and assets

- `index.html`: page content, project previews and links.
- `styles.css`: design tokens, responsive layouts and effects.
- `script.js`: toolkit data, interactions and project detail content.
- `assets/`: local SVG icons and favicon. Include this folder when deploying.
- `JJthilaharaj prof.png`: unchanged original portrait.
- `J.Jochim Thilaharaj_CV.pdf`: unchanged original downloadable CV.
- `ur-guru-enhanced.png`: previously enhanced UR GURU screenshot.

MindForge and Community Clinic use labeled illustrative interface concepts. UR GURU remains marked in progress and has no invented repository link. Existing project repositories, social links and education details are preserved.

## Validation and previews

Chrome browser checks cover widths 320, 375, 480, 680, 768, 900, 1024, 1280, 1440 and 1920px, dialogs, keyboard navigation, clipboard, hover, reduced motion, image loading, anchor targets and PDF download. See `previews/validation.txt` and the desktop, tablet and mobile screenshots in `previews/`.

External repository destinations are preserved; remote account availability was not tested. Google Fonts depends on an internet connection; offline rendering uses system fonts.

## Publish on GitHub Pages

Upload `index.html`, `styles.css`, `script.js`, the entire `assets/` folder, the portrait, CV and UR GURU screenshot to the publishing branch. Keep their relative paths and filenames intact. Choose the branch root in repository Settings → Pages. No build command is needed.

The redesigned website has not been committed, pushed or deployed automatically. The ZIP contains all deployment files and preview screenshots; temporary test scripts and Git metadata are excluded.
