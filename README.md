# Dynamic Expense Tracker Web Application

A responsive, lightweight, and modern client-side Expense Tracker application built with HTML5, CSS3, and Vanilla JavaScript. It enables users to record daily financial transactions, categorize expenditures, filter records dynamically, and maintain persistent data using Browser LocalStorage.

## Key Features

- **Dynamic Expense Logging:** Add expenses with title, amount, and specific category.
- **Persistent LocalStorage:** Data remains intact across browser refreshes and sessions.
- **Dynamic Category Filtering:** Instant list filtration based on selected spending categories.
- **Real-Time Total Calculation:** Automatically updates the running total of active or filtered items.
- **Glassmorphism UI & Micro-interactions:** Smooth CSS linear gradients, hover animations, and color transitions.
- **Full DOM Manipulation:** Modular rendering pipeline (`saveAndRender()`) ensuring state-to-UI synchronization.

## Tech Stack

- **HTML5:** Semantic document markup.
- **CSS3:** Custom CSS variables, Flexbox layout, keyframe animations, and glassmorphism.
- **JavaScript (ES6+):** Array manipulation, LocalStorage API, Event handling, and DOM parsing.

## Project Structure

```text
├── index.html        # Primary HTML markup
├── style.css         # Styling and micro-interactions
├── script.js        # Core JavaScript application logic
├── README.md         # Project documentation overview
├── research.md       # Technical research and design rationale
└── testing.md        # Comprehensive QA and manual test cases