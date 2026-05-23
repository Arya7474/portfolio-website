# Souvik Dhara - Data & Platform Engineering Portfolio

An enterprise-grade, high-fidelity portfolio website built with modern web standards, featuring interactive showcases of cloud data architecture, DevOps processes, and real-world project experiences.

---

## 🚀 Overview

This website serves as a highly personalized, premium portfolio tailored to **Souvik Dhara's** experience as a **Senior Data & DevOps Engineer**. It departs from generic "full-stack developer" templates to focus on cloud infrastructure, distributed data pipelines, batch/real-time ETL workflows, and DevOps orchestration.

### Key Highlights
- **Interactive DataOps Console**: A fully functional mock UNIX terminal that lets visitors inspect skills, experience, and projects using CLI commands.
- **Data Pipeline Simulator**: A real-time visual demonstration of an enterprise ETL flow (Ingestion $\rightarrow$ Orchestration $\rightarrow$ Compute $\rightarrow$ Consumption) with interactive state toggling.
- **Reactive Particle Constellation**: A high-performance canvas-based particle network reacting dynamically to mouse repulsion.
- **Production-Ready Contact Gateway**: AJAX-based secure messaging integrated directly with `FormSubmit.co` targeting `souvikdhara6296@gmail.com`.
- **System Theme Modes**: Instant switching between an ultra-modern dark glassmorphism layout and a clean, high-contrast light layout.

---

## 🛠 Tech Stack

- **Core Frontend**: Semantic HTML5, Vanilla JavaScript (ES6+), Vanilla CSS3.
- **Performance Graphics**: HTML5 Canvas (2D Context) for custom physics and math animation.
- **Logos & Icons**: Hand-curated, inline vector SVGs for Azure, AWS, Databricks, Apache Spark, Power BI, SharePoint, and Jenkins, ensuring high-fidelity rendering on high-DPI displays.
- **Contact Ingestion**: FormSubmit.co API with AJAX asynchronous fetch dispatching.
- **Automated Validation**: Puppeteer (Headless Chrome) integration for End-to-End interaction testing.

---

## 📁 File Structure

```text
portfolio-website/
├── index.html          # Main HTML entry point, page structure, and SVG assets
├── main.js             # Terminal command controller, pipeline simulation, & canvas animation
├── style.css           # Styling rules, glassmorphism systems, layouts, and responsiveness
├── package.json        # Test suite dependencies (Puppeteer configuration)
└── README.md           # This comprehensive documentation file
```

---

## 🖥 Features in Detail

### 1. DataOps Interactive Console
The console mimics a Bash session (`guest@souvik.dev:~$`) running in an enterprise network tenant. It is interactive and responds to standard inputs.
- **Active Commands**:
  - `help`: Lists all available commands with usage descriptions.
  - `about`: Outputs a concise summary of Souvik's core professional values.
  - `skills`: Prints the technical skills matrix directly in the terminal interface.
  - `journey`: Displays the career timeline (Sigmoid Analytics, Haleon) as formatted terminal lines.
  - `projects`: Lists the core active data engineering projects.
  - `pipeline`: Reports active simulated statistics of the Azure Databricks spark compute cluster.
  - `contact`: Outputs official contact details and email targets.
  - `clear`: Purges output blocks to clear screen space.
  - `sudo`: Easter egg command. Running `sudo rm -rf /` triggers a mock administrative pipeline teardown sequence with custom warning messages before denying absolute root access.

### 2. Interactive Data Pipeline Simulator
Visualizes an end-to-end cloud ETL architecture:
1. **Sources**: POS API endpoints and SharePoint CSV data stores.
2. **Orchestrator**: Azure Data Factory (ADF) pipeline triggers.
3. **Compute**: Azure Databricks PySpark transformation workers.
4. **Analytics**: Azure Synapse Analytics data warehouse and Power BI dashboards.

**Interactivity**:
- The "Pause Pipeline" button halts the animated flow particles instantly and updates the component states.
- The throughput slider adjusts the mock row ingestion volume (e.g., `450k rows`) and updates Databricks worker pools dynamically.

### 3. Contact Form & Email Ingestion
The contact form uses a modern fetch method to send submissions directly to `souvikdhara6296@gmail.com` via FormSubmit's AJAX endpoint:
- Uses client-side validation to verify emails, names, and messages.
- Displays inline warning states and success prompts without refreshing the page.
- Includes a honeypot (`_honey`) and CAPTCHA bypass (`_captcha`) to prevent bot submissions.

---

## 🏃 Getting Started & Running Locally

### 1. Serve the Site
Since the app makes standard asset requests and runs full-page scripts, it is best run through a local HTTP server rather than opening `index.html` directly as a file.

**Using Python**:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

**Using Node (Live Reload)**:
If you prefer automatic reloading, install `live-server` globally and start:
```bash
npm install -g live-server
live-server --port=8000
```

### 2. Form Activation Step
When submitting the contact form for the **very first time**:
1. Fill out the contact form and click **Send Signal**.
2. FormSubmit will send a validation email to `souvikdhara6296@gmail.com`.
3. Open the email and click **Activate Form** (one-time setup).
4. All subsequent submissions will route directly to your inbox as silent JSON payloads.

---

## 🧪 Running Automated Tests

A Puppeteer integration script is provided in the parent testing directory to run automated verification sequences. It validates the terminal commands, pipeline toggle buttons, theme transitions, and contact form submissions.

To run the automated validation tests:
1. Ensure the site is running locally on port `8000`.
2. Run the test script using Node:
   ```bash
   node /Users/scorvicsdomain/.gemini/antigravity/brain/27ea3593-3f1c-4366-83ba-ab0353b3430c/scratch/test_portfolio.js
   ```
3. The script will output execution steps and save high-resolution screenshots to check visual fidelity under different states:
   - `01_hero_default.png`
   - `02_terminal_help.png`
   - `03_terminal_sudo.png`
   - `04_pipeline_paused.png`
   - `05_light_theme.png`
   - `06_contact_success.png`
