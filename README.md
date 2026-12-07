# EventSchool – School Event Management System

**Project ID:** WD-SCH-005  
**School:** Sri Vidya Matriculation Higher Secondary School, Coimbatore, Tamil Nadu, India  
**Stack:** HTML5, CSS3, Vanilla JavaScript (ES6), Chart.js, Font Awesome, LocalStorage  

## Overview
EventSchool is a responsive, modern SaaS-style School Event Management System designed for school administrators, event coordinators, teachers, and student volunteers. All data persists locally in the browser using `LocalStorage`, requiring no backend server.

## Demo Credentials (Frontend Demonstration Only)
> **Note:** Authentication and role-based restrictions are implemented purely in the frontend for demonstration purposes and are not intended as production security.

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** (Karthik Raj) | `admin` | `admin123` |
| **Coordinator** (Priya Lakshmi) | `priya` | `priya123` |
| **Volunteer** (Arjun Kumar) | `arjun` | `arjun123` |

## Key Modules
1. **Dashboard:** 6 live KPI cards, Quick Actions, Monthly Event Statistics & Category Charts, Upcoming Events, Budget Overview, Recent Registrations, and Activity Feed.
2. **Events Management:** Create, edit, delete, search, filter (category, status, date), sort, toggle Cards/Table view, and inspect full Event Details with speakers, schedule, and participants.
3. **Registration Management:** Full CRUD for student/teacher/parent participants, live attendance status updates, filtering, and CSV export.
4. **Schedule Planning:** Event-by-event timeline management (including Pongal Celebration, Annual Day 2026, etc.).
5. **Resource Management:** Track classrooms, auditoriums, sports grounds, projectors, microphones, chairs, tables, and sound systems with booking status and estimated costs.
6. **Volunteer Coordination:** Manage 45+ volunteers, assign tasks, update availability and task progress.
7. **Budget Tracking:** Track income and expenses in Indian Rupees (`₹`), automatic remaining balance calculation, category breakdown chart, and CSV report export.
8. **Photo Gallery:** Filterable event gallery with image upload preview, lightbox modal, and delete support.
9. **Event Calendar:** Interactive monthly calendar with clickable event pills.
10. **Reports & Analytics:** Bar, Pie, Line, and Doughnut charts powered by Chart.js with one-click CSV downloads.
11. **UX Extras:** Light & Dark mode, responsive mobile drawer sidebar, global search, notification dropdown, custom confirmation dialogs, and toast notifications.

## Running Locally
- Open `index.html` directly in any modern browser, **or**
- Open the project folder in VS Code and launch with the **Live Server** extension.

## Project Structure
```text
eventschool/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── logo.svg
    └── gallery/
        ├── annual-day.svg
        ├── cultural-festival.svg
        ├── pongal.svg
        ├── science-exhibition.svg
        └── sports-day.svg
```
