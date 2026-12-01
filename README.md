# 🎓 Semester Examination & NPTEL Portal | Multi-Subject MCQ Practice & Assessment Platform

A responsive, high-performance web platform built for exam practice and self-assessment across university semester courses and NPTEL certification exams, featuring full question and option shuffling, instant answer verification, timed mock exams, and professional PDF question banks.

Hosted live on **GitHub Pages**:
👉 **[https://anand0708singh.github.io/mcqs-practice/](https://anand0708singh.github.io/mcqs-practice/)**

---

## 📅 Examination Timetable & Subject Priority

The homepage automatically prioritizes **tomorrow's examination subjects** (04/11/2026) that have active question banks and quizzes ready at the very top, followed by active core course question banks.

| Priority | Subject Name | Subject Code | Date / Term | Status | Question Bank | Units / Scope Covered |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1️⃣ | **Windows .NET (WPF)** | `MOB503` | **04/11/2026** *(Tomorrow)* | 🟢 **Ready** | **100 MCQs** | Unit V (Graphics, Templates, Animation) & Unit VI (Windows, Pages, Controls) |
| 2️⃣ | **Information Security** | `IT5054` | **04/11/2026** *(Tomorrow)* | 🟢 **Ready** | **108 MCQs** | Unit V (Authentication, Biometrics, Passwords) & Unit VI (Firewalls, IDS, CAPTCHA) |
| 3️⃣ | **Machine Learning** | `AI502` | **04/11/2026** *(Tomorrow)* | 🟢 **Ready** | **106 MCQs** | Unit V (Unsupervised Learning, Neural Nets) & Unit VI (Advanced ML, RL, GANs) |
| 4️⃣ | **Introduction to Algorithms & Analysis (IAA)** | `CS163` | **Semester Core / SWAYAM** | 🟢 **Ready** | **130 MCQs** | Complete Week 0 to Week 12 Question Bank (noc26_cs163) |
| 5️⃣ | **Web Technology with .NET** | `IT5058` | **03/11/2026** | 🟢 **Ready** | **465 MCQs** | Unit V (Controllers, Razor, Models) & Unit VI (Validation, Auth, APIs) |
| 6️⃣ | **Data Communication and Networking (DCN)** | `IT5052` | **03/11/2026** | 🟢 **Ready** | **395 MCQs** | Unit IV (Network Layer), Unit V (Transport Layer), Unit VI (Application Layer) |
| 7️⃣ | **Cloud Infrastructure & Resource Management**| `IT5056` | **04/11/2026** *(Tomorrow)* | ⏳ Pending | `subjects/cloud-infrastructure/` | - |
| 8️⃣ | **Software Testing** | `SE504` | **04/11/2026** *(Tomorrow)* | ⏳ Pending | `subjects/software-testing/` | - |
| 9️⃣ | **Design of Wearable and Smart Gadgets** | `DWG501` | **03/11/2026** | ⏳ Pending | `subjects/wearable-gadgets/` | - |

**Total Active Verified Question Bank: 1,304 MCQs across 6 Core Subjects!**

---

## ✨ Platform Features

### 1. Subject-Isolated Practice Hub
- **Home Choice Portal**: Choose any subject from the official timetable to enter its dedicated practice space.
- **Strict Subject Isolation**: When a subject is chosen (e.g., IAA, DCN, Machine Learning, Information Security, Windows .NET, or Web .NET), only questions from that subject's curriculum are loaded.
- **Fallback Status Screen**: Clear exam date/time details and folder guidance for pending subjects.

### 2. Dual Assessment Engines
- **🎯 Practice Mode (Instant Learning)**:
  - Immediate visual feedback on every selection (Green for correct, Red for incorrect).
  - Clear explanations highlighting the correct answer choice and technical rationale.
- **⏱️ Exam / Self-Assessment Mode**:
  - Live timer tracking elapsed time.
  - Interactive Question Palette with real-time indicators for Answered, Flagged, and Unanswered questions.
  - Submit confirmation preventing accidental premature submissions.

### 3. Smart Shuffling & Custom Question Counts
- **Double Randomization**:
  - **Question Shuffling**: Questions appear in a randomized order each attempt.
  - **Option (Answer) Shuffling**: A, B, C, D choices are dynamically scrambled so answers cannot be memorized by position.
- **Flexible Question Counts**:
  - Quick 20, Standard 50, Intensive 100, or Full Set.
  - **Custom Amount ✍️**: Enter any specific number of questions (with auto-detected maximum limit validation).

### 4. Comprehensive Score & Review Analytics
- Circular SVG progress ring with color-coded score tiers.
- Accurate metrics for Correct, Incorrect, Skipped, and Time Elapsed.
- **⚠️ Retry Incorrect Questions**: Re-attempts only your mistakes in a fresh, randomized session.
- Filterable card-by-card question review (All, Correct, Incorrect, or Flagged).

### 5. Mobile-Optimized & Dark Mode
- **Sticky Status & Bottom Navigation**: Keeps questions comfortably in view on phones without erratic scrolling.
- **Collapsible Mobile Palette**: Easy access to question numbers without cluttering the screen.
- **Dark / Light Theme Toggle**: Persistent theme saved in local storage.
- **Downloadable PDF Question Banks**: One-click PDF download button for offline revision for every active subject.

---

## 📂 Repository & Folder Architecture

```text
mcqs-practice/
├── index.html                                        # Main web application entry point
├── style.css                                         # Responsive styling & themes
├── app.js                                            # Quiz engine, priority sorting & state management
├── subjects.js                                       # Master timetable registry with tomorrow's priority
├── questions.js / questions.json                     # Root questions database
├── generate_all_pdfs.py                              # ReportLab multi-subject PDF generator
├── README.md                                         # Project documentation
├── iaa/                                              # Source course materials
└── subjects/                                         # Isolated subject directories
    ├── iaa/                                          # CS163 - Introduction to Algorithms & Analysis (NEW)
    │   ├── CS163_IAA_Weeks_0_to_12_MCQ_Question_Bank.pdf # Complete 130 MCQs Printable PDF
    │   ├── questions.js
    │   └── questions.json
    ├── windows-dotnet/                               # MOB503 - Windows .NET (WPF) [TOMORROW]
    │   ├── MOB503_Windows_DotNet_Units_V_VI_MCQ_Question_Bank.pdf # Downloadable printable PDF (100 MCQs)
    │   ├── questions.js
    │   └── questions.json
    ├── information-security/                         # IT5054 - Information Security [TOMORROW]
    │   ├── IT5054_IS_Units_V_VI_MCQ_Question_Bank.pdf # Downloadable printable PDF (108 MCQs)
    │   ├── questions.js
    │   └── questions.json
    ├── machine-learning/                             # AI502 - Machine Learning [TOMORROW]
    │   ├── AI502_ML_Units_V_VI_MCQ_Question_Bank.pdf # Downloadable printable PDF (106 MCQs)
    │   ├── questions.js
    │   └── questions.json
    ├── web-dotnet/                                   # IT5058 - Web Technology with .NET
    │   ├── IT5058_Unit_V_VI_MCQ_Question_Bank.pdf    # Downloadable printable PDF (465 MCQs)
    │   ├── questions.js
    │   └── questions.json
    └── dcn/                                          # IT5052 - Data Communication and Networking
        ├── IT5052_DCN_Units_IV_V_VI_MCQ_Question_Bank.pdf  # Generated 61-page printable PDF (395 MCQs)
        ├── questions.js
        └── questions.json
```

---

## 🚀 Running Locally or Deploying

To run locally in any browser:
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000`.

To push updates to GitHub Pages:
```bash
git add .
git commit -m "feat: integrate IAA subject with 130 MCQs, printable PDF & updated portal"
git push origin main
```
