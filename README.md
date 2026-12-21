# Harness Design Decisions — quiz website

A static HTML/CSS/JavaScript site of 1,196 situation-based multiple-choice questions on
agentic harness design decisions, drawn from *Enterprise Agentic Harness Engineering:
System Design Patterns*.

Open `index.html` in any browser (no server or build step needed).

## Question types
- **Design decisions** (71, hand-written in `data/decisions.js`): a company situation, four
  options, the best decision, a reason for every option, and the chapter lesson.
- **Name the pattern** (375): a company case from the book; pick the pattern at work.
- **Fit the requirement** (375): a need and the win you want; pick the pattern.
- **Spot the pitfall** (375): you adopted a pattern; pick the risk the book warns about.

The three drills are generated at load time from `data/book.js`, which `tools/gen.py`
builds from the manuscript's parsed text (`book/redesign-src/blocks.json`):

    python3 tools/gen.py ../book/redesign-src/blocks.json data/book.js

## Files
- `index.html` — page structure (home, chapter chooser, quiz, results, progress)
- `css/site.css` — styling after the book's Pattern Index design (part colours, Inter + Lora)
- `js/app.js` — quiz engine; progress is saved in the browser's localStorage
- `data/decisions.js` — hand-written questions (edit or add more here)
- `data/book.js` — generated parts, chapters, lessons and all 375 patterns
