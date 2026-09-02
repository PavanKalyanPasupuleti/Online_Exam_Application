# 🎓 Online Proctor-Based Exam Application

A robust, client-side web application designed to conduct online examinations with built-in proctoring (anti-cheating) features. This project focuses on dynamic DOM manipulation, state management, and browser security APIs.

## 🚀 Key Features

- **Dynamic Question Rendering:** Questions are injected into the UI via JavaScript, allowing for a smooth, single-page experience.
- **Real-time Navigation Grid:** A question palette that tracks answered, current, and unvisited questions.
- **Auto-Submission Timer:** A 15-minute countdown timer with visual alerts (pulses red when less than 5 minutes remain).
- **Comprehensive Result Analysis:** Instant score calculation with a detailed breakdown of correct vs. incorrect answers.
- **Proctoring Logic (Anti-Cheating):** Multi-layered security to ensure exam integrity.

---

## 🛡️ Anti-Cheating (Proctoring) Implementation

In a real-world scenario, exam integrity is crucial. I implemented the following technical constraints to decrease cheating:

1.  **Tab Switch Detection (`Visibility API`):** 
    - Using `document.visibilitychange`, the application detects if a user switches to another tab or minimizes the window. 
    - **Logic:** The user is given a maximum of 3 warnings. On the 3rd violation, the exam is automatically submitted.
2.  **Focus Loss Tracking (`Window Blur`):** 
    - Detects if the user clicks outside the browser or opens a different application (like a calculator or notepad) using the `window.blur` event.
3.  **Content Protection:**
    - **Right-Click Blocked:** Disabled the `contextmenu` event to prevent users from using "Search Google for image/text."
    - **Copy/Cut Blocked:** Intercepted the `copy` event to prevent users from sharing questions or pasting them into AI tools.
4.  **Shuffle Logic:** 
    - Options are randomized using a shuffle algorithm every time a question is loaded, ensuring users cannot simply memorize option positions (A, B, C, D).

---

## 💻 Core Technical Concepts Used

- **State Management:** Used a centralized `answers` array to track user inputs across 20 different questions without page refreshes.
- **DOM Manipulation:** Extensively used `document.createElement` and `innerHTML` to update the question area and navigation grid dynamically.
- **Higher-Order Array Methods:**
    - `.map()` for generating the final result summary.
    - `.filter()` to calculate the final score and count unanswered questions.
    - `.forEach()` to render the question navigation grid.
- **Asynchronous Logic:** Implemented `setInterval` for the countdown timer and managed cleanup to prevent memory leaks.
- **CSS Grid & Flexbox:** Created a responsive "Split-View" layout (Main Content + Question Sidebar).

---

## 🛠️ How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/PavanKalyanPasupuleti/Online_Exam_Application.git