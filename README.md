# MyPortfolio

A static portfolio website built with HTML, Tailwind (CDN), and vanilla JavaScript.

## Repository Structure

```text
.
├── index.html
├── README.md
└── assets
    ├── css
    │   └── styles.css
    ├── images
    │   └── Vaibhav.jpeg
    └── js
        ├── app
        │   └── portfolio-app.js
        ├── config
        │   └── tailwind-config.js
        ├── data
        │   └── portfolio-data.js
        └── sections
            ├── about
            │   ├── about-data.js
            │   └── about-section.js
            ├── building
            │   ├── building-data.js
            │   └── building-section.js
            ├── coding-profiles
            │   └── coding-profiles-section.js
            ├── modals
            │   ├── c-square-modal.js
            │   ├── contact-modal.js
            │   ├── modals-loader.js
            │   ├── project-modal.js
            │   └── resume-modal.js
            ├── contact
            │   ├── contact-data.js
            │   └── contact-section.js
            ├── experience
            │   ├── experience-data.js
            │   └── experience-section.js
            ├── home
            │   ├── home-data.js
            │   └── home-section.js
            └── projects
                ├── projects-data.js
                └── projects-section.js
            ├── testimonials
            │   └── testimonials-section.js
            └── section-loader.js
```

## Notes

- `assets/js/config/tailwind-config.js`: Tailwind theme/config used by CDN setup.
- `assets/js/sections/*/*-data.js`: Section-owned content split by portfolio area.
- `assets/js/sections/*/*-section.js`: Section markup partials that hydrate placeholders in `index.html`.
- `assets/js/sections/modals/*-modal.js`: Modal markup partials kept separate from the page shell.
- `assets/js/sections/section-loader.js`: Small bootstrap that renders the section partials before the app initializes.
- `assets/js/sections/modals/modals-loader.js`: Boots modal partials before the app initializes.
- `assets/js/data/portfolio-data.js`: Portfolio content/data source.
- `assets/js/app/portfolio-app.js`: UI behavior and interactive features.

## Run Locally

Open `index.html` directly in a browser, or serve the folder with any static server.
