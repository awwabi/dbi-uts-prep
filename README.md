# TechShop Web Programming Lab Series

## Overview

A progressive, hands-on lab series for teaching **HTML, CSS, and JavaScript** fundamentals. Students build a complete **TechShop Product Catalog** website across 19 labs, starting from basic HTML structure and ending with a full interactive shopping cart.

**Target Audience:** Complete beginners with no prior web development experience.

---

## Lab Structure

| Lab | Phase | Topic | Format | Duration |
|-----|-------|-------|--------|----------|
| 01 | HTML Fundamentals | Basic HTML Structure | TODO | 30 min |
| 02 | HTML Fundamentals | HTML Elements & Tags | TODO | 40 min |
| 03 | HTML Fundamentals | Static vs Dynamic Websites | TODO | 45 min |
| 04 | HTML Fundamentals | Links, Images & Semantic HTML | TODO | 40 min |
| 05 | HTML Tables | Basic Table Creation | TODO | 30 min |
| 06 | HTML Tables | Table with Rowspan | TODO | 45 min |
| 07 | HTML Tables | Table with Colspan | TODO | 45 min |
| 08 | HTML Tables | Complex Table (Rowspan + Colspan) | TODO | 60 min |
| 09 | HTML Forms | Basic Form (Text Inputs) | TODO | 40 min |
| 10 | HTML Forms | Selection Inputs (Radio/Checkbox/Dropdown) | TODO | 45 min |
| 11 | HTML Forms | Complete Order Form | TODO | 50 min |
| 12 | HTML Forms | HTML5 Form Validation | TODO | 40 min |
| 13 | CSS Styling | CSS Basics (Selectors, Box Model) | TODO | 50 min |
| 14 | CSS Styling | CSS Layout with Flexbox | TODO | 60 min |
| 15 | JavaScript | JS Basics (Variables, Functions, Arrays) | TODO | 60 min |
| 16 | JavaScript | DOM Manipulation | Full Code + Challenges | 60 min |
| 17 | JavaScript | Form Handling with JS | Full Code + Challenges | 75 min |
| 18 | JavaScript | Shopping Cart (Full Interactive) | Full Code + Challenges | 90 min |
| 19 | Final Project | Complete TechShop Website | Capstone | 2-3 hours |

---

## Progressive Learning Path

### Phase 1: HTML Fundamentals (Labs 1-4)
Students learn the building blocks of the web. Each lab builds on the TechShop theme.
- **Lab 1:** Basic HTML skeleton — `<!DOCTYPE>`, `<html>`, `<head>`, `<body>`, headings, paragraphs
- **Lab 2:** Lists (ul, ol, dl), text formatting (`<strong>`, `<em>`, `<mark>`)
- **Lab 3:** Static vs Dynamic concepts — hardcoded product cards, understanding limitations
- **Lab 4:** Navigation (`<nav>`, `<a>`), images (`<img>`), semantic HTML (`<header>`, `<main>`, `<footer>`)

### Phase 2: HTML Tables (Labs 5-8)
Students master table creation, progressively adding complexity.
- **Lab 5:** Basic tables — `<table>`, `<tr>`, `<th>`, `<td>`, `<thead>`, `<tbody>`
- **Lab 6:** Rowspan — merging cells vertically, category grouping
- **Lab 7:** Colspan — merging cells horizontally, grouped headers
- **Lab 8:** Complex tables — combining rowspan + colspan, class schedule

### Phase 3: HTML Forms (Labs 9-12)
Students learn all form input types and validation.
- **Lab 9:** Text inputs, labels, textarea, form structure
- **Lab 10:** Radio buttons, checkboxes, dropdowns (`<select>`)
- **Lab 11:** Complete order form combining all elements, `<fieldset>`, `<optgroup>`
- **Lab 12:** HTML5 validation (required, pattern, min, max, type validation)

### Phase 4: CSS Styling (Labs 13-14)
Students add visual design to the catalog.
- **Lab 13:** CSS selectors, colors, fonts, box model, table styling, hover effects
- **Lab 14:** Flexbox layout, responsive product grid, page layout (header/nav/footer)

### Phase 5: JavaScript (Labs 15-18)
Students add interactivity with JavaScript.
- **Lab 15:** Variables, strings, arrays, functions, conditionals, objects
- **Lab 16:** DOM manipulation — dynamically creating product cards
- **Lab 17:** Form handling — real-time validation, dynamic order summary
- **Lab 18:** Complete shopping cart — add/remove, quantity, totals, localStorage

### Phase 6: Final Project (Lab 19)
Students independently build a complete TechShop website combining all concepts.

---

## How to Use These Labs

### For Students
1. Open the lab's `index.html` file in a text editor (VS Code recommended)
2. Read the learning objectives and instructions at the top
3. Find all `TODO` comments and complete the missing code
4. Open the file in a browser to see your results
5. Complete the Exploration Challenges after all TODOs are done

### For Lecturers
1. Each lab file has clear `TODO` markers with hints
2. Solution files are in the `solutions/` folder
3. Labs 1-15 use TODO format (guided); Labs 16-18 provide full code + challenges
4. Lab 19 is an independent capstone with a feature checklist
5. Use the grading rubric below for assessment

---

## Grading Rubric

| Criteria | Weight | Description |
|----------|--------|-------------|
| TODO Completion | 40% | All TODO items correctly implemented |
| Code Quality | 20% | Clean, properly indented, correct HTML structure |
| Exploration Challenges | 20% | At least 3 challenges attempted per lab |
| Final Project | 20% | Feature checklist completion (Lab 19) |

### Grade Scale
- **A (90-100):** All TODOs + 4+ exploration challenges + all core final project features
- **B (80-89):** All TODOs + 3 exploration challenges + most final project features
- **C (70-79):** Most TODOs + 2 exploration challenges + basic final project
- **D (60-69):** Some TODOs completed, minimal exploration
- **E (<60):** Incomplete work

---

## Common Student Issues & Tips

### HTML Tables
- Students often forget to remove `<td>` elements when using rowspan — the table will look broken
- Drawing the table on paper first (Lab 8) is highly recommended

### Forms
- Students confuse `id` and `name` attributes — explain that `id` is for CSS/JS, `name` is for form submission
- Checkboxes with the same `name` behave differently than radio buttons

### CSS
- Students struggle with Flexbox concepts initially — use visual analogies (boxes in a row)
- The box model (content → padding → border → margin) needs a diagram

### JavaScript
- `let` vs `const` confusion — emphasize: use `const` by default, `let` when you need to reassign
- DOM manipulation is abstract — demonstrate in browser DevTools first
- The shopping cart (Lab 18) is challenging — allow pair programming

---

## File Structure

```
uts-prep/
├── README.md                    (This file - Instructor Guide)
├── labs/
│   ├── 01-basic-structure/      (Lab 1: HTML skeleton)
│   ├── 02-html-elements/        (Lab 2: Lists, formatting)
│   ├── 03-static-vs-dynamic/    (Lab 3: Static vs dynamic)
│   ├── 04-links-and-images/     (Lab 4: Nav, images, semantic)
│   ├── 05-basic-table/          (Lab 5: Basic tables)
│   ├── 06-table-rowspan/        (Lab 6: Rowspan)
│   ├── 07-table-colspan/        (Lab 7: Colspan)
│   ├── 08-complex-table/        (Lab 8: Rowspan + Colspan)
│   ├── 09-basic-form/           (Lab 9: Text inputs)
│   ├── 10-selection-inputs/     (Lab 10: Radio/checkbox/dropdown)
│   ├── 11-complete-form/        (Lab 11: Full order form)
│   ├── 12-form-validation/      (Lab 12: HTML5 validation)
│   ├── 13-css-basics/           (Lab 13: CSS selectors, box model)
│   ├── 14-css-layout/           (Lab 14: Flexbox)
│   ├── 15-js-basics/            (Lab 15: JS fundamentals)
│   ├── 16-js-dom/               (Lab 16: DOM manipulation)
│   ├── 17-js-forms/             (Lab 17: Form handling)
│   ├── 18-js-shopping-cart/     (Lab 18: Shopping cart)
│   └── 19-final-project/        (Lab 19: Capstone)
└── solutions/
    ├── lab01-solution.html
    ├── lab05-solution.html
    ├── lab06-solution.html
    ├── lab08-solution.html
    └── lab15-solution.html
```

---

## Suggested Schedule

| Week | Labs | Topic |
|------|------|-------|
| 1 | 1-2 | HTML Fundamentals (Structure, Elements) |
| 2 | 3-4 | HTML Fundamentals (Static/Dynamic, Links & Images) |
| 3 | 5-6 | HTML Tables (Basic, Rowspan) |
| 4 | 7-8 | HTML Tables (Colspan, Complex) |
| 5 | 9-10 | HTML Forms (Text Inputs, Selection Inputs) |
| 6 | 11-12 | HTML Forms (Complete Form, Validation) |
| 7 | 13-14 | CSS (Basics, Flexbox Layout) |
| 8 | 15-16 | JavaScript (Basics, DOM Manipulation) |
| 9 | 17-18 | JavaScript (Forms, Shopping Cart) |
| 10 | 19 | Final Project (Capstone) |
