# VivaSim — Viva & Oral Exam Simulator

A lightweight, zero-dependency web application for practicing progressive 5-stage oral exams across core computer science subjects with instant rubric-based feedback.

## Features

- **6 Computer Science Subjects**: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Object-Oriented Programming, and Web Development.
- **5 Progressive Stages per Subject**:
  1. Foundations
  2. Mechanism
  3. Analysis & Trade-offs
  4. Edge Cases & Pitfalls
  5. Synthesis & Application
- **Instant Examiner Feedback**: Evaluates typed responses for covered concepts, missed key points, common misconceptions, and oral articulation depth, paired with a model oral answer.
- **Voice Dictation (Optional)**: Uses the browser's Web Speech API when available.
- **Final Summary & Transcript**: Overall grade, expandable 5-stage breakdown, and one-click Markdown transcript copy.
- **Light & Dark Mode**: Automatically follows system preference with a manual toggle persisted in `localStorage`.

## Project Structure

```text
skill-development/
├── viva-simulator/
│   ├── index.html       # Semantic 3-view app shell (Subject Picker, Exam, Summary)
│   ├── styles.css       # Responsive light/dark theme styling
│   ├── app.js           # UI state machine, inline code rendering, dictation & transcript
│   ├── questions.js     # 6 subjects × 5 progressive questions with rubrics & model answers
│   └── evaluator.js     # Deterministic rubric scoring & misconception detection
├── .env.example         # Optional server configuration template
├── .gitignore
└── README.md
```

## Running Locally

Because the app uses native ES modules (`<script type="module">`), serve the `viva-simulator` directory over HTTP rather than opening `index.html` via `file://`.

Using Python (no dependencies required):

```bash
python -m http.server 8765 --directory viva-simulator
```

Then open [http://localhost:8765](http://localhost:8765) in your browser.

## Environment Variables

Copy `.env.example` to `.env` if you wrap or proxy the app with a custom server:

- `PORT` (default: `8765`): Port used when serving the static files locally.
