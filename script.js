/* ==========================================================================
   EventSchool – School Event Management System (Frontend Demo)
   Sri Vidya Matriculation Higher Secondary School, Coimbatore, Tamil Nadu
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'eventschool_state_v1';
  const THEME_KEY = 'eventschool_theme_v1';
  const SESSION_KEY = 'eventschool_session_v1';

  const charts = {};
  let confirmCallback = null;
  let currentEventView = 'cards';
  let currentGalleryCat = 'All';
  let calendarDate = new Date(2026, 0, 1); // Start on Jan 2026 to showcase Pongal & 2026 events
  let uploadedImageDataUrl = '';

  // ==================== SEED DATA ====================
  function createSeedState() {
    const users = [
      { id: 'u1', username: 'admin', password: 'admin123', fullName: 'Karthik Raj', role: 'Admin', email: 'karthik.raj@srividya.edu.in' },
      { id: 'u2', username: 'priya', password: 'priya123', fullName: 'Priya Lakshmi', role: 'Coordinator', email: 'priya.lakshmi@srividya.edu.in' },
      { id: 'u3', username: 'arjun', password: 'arjun123', fullName: 'Arjun Kumar', role: 'Volunteer', email: 'arjun.kumar@srividya.edu.in' }
    ];

    const events = [
      {
        id: 'ev1',
        title: 'Annual Day Celebration 2026',
        description: 'Grand annual day featuring academic excellence awards, classical dance, drama, and chief guest address.',
        category: 'Celebrations',
        date: '2026-02-20',
        startTime: '17:00',
        endTime: '20:30',
        venue: 'Main Auditorium',
        maxParticipants: 400,
        registeredCount: 185,
        organizer: 'Priya Lakshmi',
        budget: 55000,
        status: 'Open for Registration',
        speakers: ['Karthik Raj', 'Dr. Ramesh Kumar', 'Meenakshi Devi']
      },
      {
        id: 'ev2',
        title: 'Pongal Celebration',
        description: 'Traditional Tamil harvest festival with Pongal pot cooking, folk dance, uri adi, and kolam competition.',
        category: 'Celebrations',
        date: '2026-01-14',
        startTime: '09:00',
        endTime: '13:00',
        venue: 'School Courtyard',
        maxParticipants: 350,
        registeredCount: 160,
        organizer: 'Karthik Raj',
        budget: 30000,
        status: 'Open for Registration',
        speakers: ['Karthik Raj', 'Meenakshi Devi']
      },
      {
        id: 'ev3',
        title: 'Tamil Literary Festival',
        description: 'Elocution, Thirukkural recitation, poetry writing, and debate competitions celebrating Tamil heritage.',
        category: 'Cultural Events',
        date: '2026-02-05',
        startTime: '09:30',
        endTime: '15:30',
        venue: 'Bharathi Hall',
        maxParticipants: 180,
        registeredCount: 95,
        organizer: 'Meenakshi Devi',
        budget: 18000,
        status: 'Open for Registration',
        speakers: ['Meenakshi Devi', 'Kavitha Murugan']
      },
      {
        id: 'ev4',
        title: 'Inter-School Cricket Tournament',
        description: 'Annual Coimbatore zone inter-school T20 cricket championship for senior and junior boys teams.',
        category: 'Sports Events',
        date: '2026-01-28',
        startTime: '08:00',
        endTime: '17:00',
        venue: 'Sports Ground',
        maxParticipants: 160,
        registeredCount: 110,
        organizer: 'Arjun Kumar',
        budget: 28000,
        status: 'Open for Registration',
        speakers: ['Vignesh Raj', 'Arjun Kumar']
      },
      {
        id: 'ev5',
        title: 'Science Exhibition',
        description: 'Student-led STEM showcase featuring robotics, renewable energy models, and environmental science projects.',
        category: 'Academic Events',
        date: '2026-02-12',
        startTime: '09:00',
        endTime: '16:00',
        venue: 'Science Block & Labs',
        maxParticipants: 250,
        registeredCount: 130,
        organizer: 'Suresh Kumar',
        budget: 24000,
        status: 'Planning',
        speakers: ['Suresh Kumar', 'Divya Srinivasan']
      },
      {
        id: 'ev6',
        title: 'Independence Day Celebration',
        description: 'Flag hoisting ceremony, NCC parade, patriotic choir, and cultural tribute by students.',
        category: 'Celebrations',
        date: '2026-08-15',
        startTime: '08:00',
        endTime: '11:00',
        venue: 'Assembly Ground',
        maxParticipants: 500,
        registeredCount: 140,
        organizer: 'Karthik Raj',
        budget: 15000,
        status: 'Planning',
        speakers: ['Karthik Raj', 'Lakshmi Narayanan']
      },
      {
        id: 'ev7',
        title: "Teachers' Day Celebration",
        description: 'Student-organized felicitation ceremony honoring teachers with cultural performances and appreciation awards.',
        category: 'Celebrations',
        date: '2026-09-05',
        startTime: '10:00',
        endTime: '13:30',
        venue: 'Main Auditorium',
        maxParticipants: 300,
        registeredCount: 85,
        organizer: 'Priya Lakshmi',
        budget: 16000,
        status: 'Planning',
        speakers: ['Nithya Lakshmi', 'Aravind Kumar']
      },
      {
        id: 'ev8',
        title: 'Cultural Dance Competition',
        description: 'Inter-house Bharatanatyam, folk, and semi-classical group dance competition.',
        category: 'Cultural Events',
        date: '2026-01-22',
        startTime: '10:00',
        endTime: '15:00',
        venue: 'Main Auditorium',
        maxParticipants: 150,
        registeredCount: 75,
        organizer: 'Divya Srinivasan',
        budget: 14000,
        status: 'In Progress',
        speakers: ['Divya Srinivasan', 'Revathi Devi']
      },
      {
        id: 'ev9',
        title: 'Mathematics Quiz Competition',
        description: 'Rapid-fire logic, Vedic maths, and problem-solving olympiad for classes VIII to XII.',
        category: 'Academic Events',
        date: '2025-11-18',
        startTime: '10:00',
        endTime: '13:00',
        venue: 'Seminar Hall 1',
        maxParticipants: 120,
        registeredCount: 60,
        organizer: 'Vignesh Raj',
        budget: 8000,
        status: 'Completed',
        speakers: ['Vignesh Raj']
      },
      {
        id: 'ev10',
        title: 'Parent-Teacher Meeting',
        description: 'Term-end academic progress review and student mentorship discussion with parents.',
        category: 'Parent-Teacher Meetings',
        date: '2025-12-12',
        startTime: '09:00',
        endTime: '15:00',
        venue: 'Respective Classrooms',
        maxParticipants: 400,
        registeredCount: 90,
        organizer: 'Kavitha Murugan',
        budget: 5000,
        status: 'Completed',
        speakers: ['Karthik Raj', 'Kavitha Murugan']
      }
    ];

    // Add 14 realistic academic year events so Total Events = 24 and Total Registrations = 1250
    const extraTitles = [
      ['Robotics & AI Workshop', 'Workshops', '2025-07-18', 'Completed', 22],
      ['Annual Sports Meet', 'Sports Events', '2025-08-22', 'Completed', 15],
      ['Onam Cultural Harmony', 'Cultural Events', '2025-09-10', 'Completed', 10],
      ['Career Guidance Seminar', 'Workshops', '2025-09-25', 'Completed', 8],
      ['Gandhi Jayanthi Essay Contest', 'Academic Events', '2025-10-02', 'Completed', 8],
      ['Navaratri Golu & Bhajan', 'Celebrations', '2025-10-14', 'Completed', 10],
      ['Cyber Safety Workshop', 'Workshops', '2025-10-28', 'Completed', 8],
      ['Children’s Day Carnival', 'Celebrations', '2025-11-14', 'Completed', 12],
      ['Inter-House Volleyball', 'Sports Events', '2025-11-26', 'Completed', 8],
      ['Mid-Term Parent Briefing', 'Parent-Teacher Meetings', '2025-12-03', 'Completed', 6],
      ['Eco Club Tree Plantation', 'Workshops', '2025-06-20', 'Completed', 5],
      ['English Debate Championship', 'Academic Events', '2025-07-08', 'Completed', 4],
      ['Yoga & Wellness Day', 'Sports Events', '2025-06-21', 'Completed', 2],
      ['Alumni Mentorship Meet', 'Workshops', '2025-12-20', 'Completed', 2]
    ];

    extraTitles.forEach((item, idx) => {
      events.push({
        id: `ev${11 + idx}`,
        title: item[0],
        description: `${item[0]} organized for students and faculty at Sri Vidya Matriculation Higher Secondary School.`,
        category: item[1],
        date: item[2],
        startTime: '09:30',
        endTime: '13:30',
        venue: idx % 2 === 0 ? 'Main Auditorium' : 'Seminar Hall 2',
        maxParticipants: 150,
        registeredCount: item[4],
        organizer: idx % 2 === 0 ? 'Suresh Kumar' : 'Priya Lakshmi',
        budget: 7500,
        status: item[3],
        speakers: ['Karthik Raj']
      });
    });

    const registrations = [
      { id: 'p1', regId: 'REG-2026-001', name: 'Aravind Kumar', cls: 'XII - A', dept: 'Computer Science', email: 'aravind.k@srividya.edu.in', phone: '9842211001', type: 'Student', eventId: 'ev2', date: '2026-01-05', attendance: 'Present' },
      { id: 'p2', regId: 'REG-2026-002', name: 'Nithya Lakshmi', cls: 'XI - B', dept: 'Biology', email: 'nithya.l@srividya.edu.in', phone: '9842211002', type: 'Student', eventId: 'ev2', date: '2026-01-05', attendance: 'Present' },
      { id: 'p3', regId: 'REG-2026-003', name: 'Santhosh Raj', cls: 'XII - C', dept: 'Commerce', email: 'santhosh.r@srividya.edu.in', phone: '9842211003', type: 'Student', eventId: 'ev4', date: '2026-01-06', attendance: 'Registered' },
      { id: 'p4', regId: 'REG-2026-004', name: 'Harini Priya', cls: 'X - A', dept: 'General', email: 'harini.p@srividya.edu.in', phone: '9842211004', type: 'Student', eventId: 'ev1', date: '2026-01-07', attendance: 'Registered' },
      { id: 'p5', regId: 'REG-2026-005', name: 'Praveen Kumar', cls: 'XI - A', dept: 'Mathematics', email: 'praveen.k@srividya.edu.in', phone: '9842211005', type: 'Student', eventId: 'ev5', date: '2026-01-08', attendance: 'Registered' },
      { id: 'p6', regId: 'REG-2026-006', name: 'Abinaya S', cls: 'X - B', dept: 'General', email: 'abinaya.s@srividya.edu.in', phone: '9842211006', type: 'Student', eventId: 'ev8', date: '2026-01-08', attendance: 'Present' },
      { id: 'p7', regId: 'REG-2026-007', name: 'Dinesh Kumar', cls: 'IX - A', dept: 'General', email: 'dinesh.k@srividya.edu.in', phone: '9842211007', type: 'Student', eventId: 'ev4', date: '2026-01-09', attendance: 'Absent' },
      { id: 'p8', regId: 'REG-2026-008', name: 'Keerthana M', cls: 'XII - B', dept: 'Biology', email: 'keerthana.m@srividya.edu.in', phone: '9842211008', type: 'Student', eventId: 'ev3', date: '2026-01-09', attendance: 'Present' },
      { id: 'p9', regId: 'REG-2026-009', name: 'Ramesh Kumar', cls: 'Parent', dept: 'PTA Member', email: 'ramesh.parent@gmail.com', phone: '9842211009', type: 'Parent', eventId: 'ev10', date: '2025-12-08', attendance: 'Present' },
      { id: 'p10', regId: 'REG-2026-010', name: 'Suresh Kumar', cls: 'Faculty', dept: 'Physics', email: 'suresh.k@srividya.edu.in', phone: '9842211010', type: 'Teacher', eventId: 'ev5', date: '2026-01-10', attendance: 'Present' }
    ];

    const schedules = {
      ev2: [
        { id: 's1', time: '9:00 AM', activity: 'Welcome Address', coordinator: 'Karthik Raj', notes: 'Main Courtyard Stage' },
        { id: 's2', time: '9:30 AM', activity: 'Tamil Cultural Dance', coordinator: 'Nithya Lakshmi', notes: 'Bharatanatyam & Folk' },
        { id: 's3', time: '10:00 AM', activity: 'Traditional Games', coordinator: 'Arjun Kumar', notes: 'Uri Adi & Tug of War' },
        { id: 's4', time: '11:00 AM', activity: 'Pongal Preparation', coordinator: 'Meenakshi Devi', notes: 'House-wise Clay Pots' },
        { id: 's5', time: '12:00 PM', activity: 'Prize Distribution', coordinator: 'Priya Lakshmi', notes: 'Best Kolam & Pongal' }
      ],
      ev1: [
        { id: 's6', time: '5:00 PM', activity: 'Prayer Song & Lighting Lamp', coordinator: 'Divya Srinivasan', notes: 'Main Auditorium' },
        { id: 's7', time: '5:30 PM', activity: 'Annual Academic Report', coordinator: 'Karthik Raj', notes: 'Principal Address' },
        { id: 's8', time: '6:15 PM', activity: 'Merit Awards & Scholarships', coordinator: 'Priya Lakshmi', notes: 'Top Rankers' },
        { id: 's9', time: '7:00 PM', activity: 'Grand Cultural Showcase', coordinator: 'Meenakshi Devi', notes: 'Music & Drama' }
      ]
    };

    const resources = [
      { id: 'r1', name: 'Main Auditorium', category: 'Venue', qty: 1, available: 0, status: 'Booked', event: 'Annual Day Celebration 2026', cost: 25000 },
      { id: 'r2', name: 'Smart Classrooms (Block A)', category: 'Venue', qty: 18, available: 14, status: 'Available', event: 'Parent-Teacher Meeting', cost: 4000 },
      { id: 'r3', name: 'Sports Grounds', category: 'Venue', qty: 2, available: 1, status: 'Booked', event: 'Inter-School Cricket Tournament', cost: 12000 },
      { id: 'r4', name: 'HD Projectors', category: 'Audio/Visual', qty: 12, available: 9, status: 'Available', event: 'Science Exhibition', cost: 6000 },
      { id: 'r5', name: 'Wireless Microphones', category: 'Audio/Visual', qty: 20, available: 12, status: 'Booked', event: 'Pongal Celebration', cost: 3500 },
      { id: 'r6', name: 'Student Chairs', category: 'Furniture', qty: 600, available: 250, status: 'Booked', event: 'Annual Day Celebration 2026', cost: 9000 },
      { id: 'r7', name: 'Display Tables', category: 'Furniture', qty: 80, available: 55, status: 'Available', event: 'Science Exhibition', cost: 5000 },
      { id: 'r8', name: 'JBL Sound Systems', category: 'Audio/Visual', qty: 4, available: 2, status: 'Booked', event: 'Cultural Dance Competition', cost: 14000 }
    ];

    const coreVolunteers = [
      { id: 'v1', name: 'Arjun Kumar', role: 'Volunteer Manager', phone: '9842200101', avail: 'Assigned', task: 'Coordinate Traditional Games & Security', event: 'Pongal Celebration', taskStatus: 'In Progress' },
      { id: 'v2', name: 'Santhosh Raj', role: 'Student Volunteer (XII-C)', phone: '9842200102', avail: 'Assigned', task: 'Cricket Pitch & Scoreboard Setup', event: 'Inter-School Cricket Tournament', taskStatus: 'In Progress' },
      { id: 'v3', name: 'Divya Srinivasan', role: 'Faculty Volunteer', phone: '9842200103', avail: 'Assigned', task: 'Stage Lighting & Backstage Cueing', event: 'Cultural Dance Competition', taskStatus: 'Completed' },
      { id: 'v4', name: 'Harini Priya', role: 'Student Volunteer (X-A)', phone: '9842200104', avail: 'Available', task: 'Registration Desk & Guest Badges', event: 'Annual Day Celebration 2026', taskStatus: 'Pending' },
      { id: 'v5', name: 'Praveen Kumar', role: 'Student Volunteer (XI-A)', phone: '9842200105', avail: 'Assigned', task: 'Science Lab Power & Projector Check', event: 'Science Exhibition', taskStatus: 'In Progress' },
      { id: 'v6', name: 'Keerthana M', role: 'Student Volunteer (XII-B)', phone: '9842200106', avail: 'Available', task: 'Tamil Literary Jury Assistance', event: 'Tamil Literary Festival', taskStatus: 'Pending' }
    ];

    const extraVolNames = [
      'Aravind Kumar', 'Nithya Lakshmi', 'Abinaya S', 'Dinesh Kumar', 'Suresh Kumar', 'Meenakshi Devi',
      'Vignesh Raj', 'Kavitha Murugan', 'Ramesh Kumar', 'Lakshmi Narayanan', 'Senthil Kumar', 'Revathi Devi',
      'Karthikeyan V', 'Pavithra S', 'Muthu Kumar', 'Deepika R', 'Bala Subramanian', 'Anitha K',
      'Naveen Raj', 'Swathi M', 'Prakash N', 'Janani R', 'Saravanan P', 'Nandhini K',
      'Gokul Krishnan', 'Aishwarya V', 'Manikandan S', 'Priyadharshini T', 'Sathish Kumar', 'Sneha R',
      'Vasanth Kumar', 'yamuna Devi', 'Ragul Dravid', 'Meera Krishnan', 'Ashok Kumar', 'Gayathri S',
      'Balaji M', 'Lavanya P', 'Kishore R'
    ];
    const volunteers = [...coreVolunteers];
    extraVolNames.forEach((name, idx) => {
      volunteers.push({
        id: `v${7 + idx}`,
        name,
        role: idx % 4 === 0 ? 'Faculty Volunteer' : 'Student Volunteer',
        phone: `98422${String(10200 + idx)}`,
        avail: idx % 3 === 0 ? 'Available' : 'Assigned',
        task: idx % 2 === 0 ? 'Hospitality & Refreshments' : 'Seating & Crowd Guidance',
        event: idx % 2 === 0 ? 'Annual Day Celebration 2026' : 'Pongal Celebration',
        taskStatus: idx % 3 === 0 ? 'Completed' : idx % 3 === 1 ? 'In Progress' : 'Pending'
      });
    });

    const transactions = [
      { id: 't1', date: '2026-01-02', desc: 'Annual School Event Budget Allocation', category: 'School Budget', type: 'Income', amount: 250000 },
      { id: 't2', date: '2026-01-05', desc: 'Main Auditorium & Stage Setup', category: 'Venue Expenses', type: 'Expense', amount: 50000 },
      { id: 't3', date: '2026-01-07', desc: 'Traditional Pongal Feast & Refreshments', category: 'Food Expenses', type: 'Expense', amount: 35000 },
      { id: 't4', date: '2026-01-09', desc: 'Floral Garlands, Banners & Stage Decor', category: 'Decoration', type: 'Expense', amount: 20000 },
      { id: 't5', date: '2026-01-10', desc: 'Sound System, Microphones & Projectors', category: 'Equipment', type: 'Expense', amount: 15000 },
      { id: 't6', date: '2026-01-11', desc: 'Printing Certificates, Badges & Stationery', category: 'Other Expenses', type: 'Expense', amount: 5000 }
    ];

    const gallery = [
      { id: 'g1', title: 'Pongal Pot & Kolam Festivities', category: 'Pongal Celebration', date: '2026-01-14', src: 'assets/gallery/pongal.svg' },
      { id: 'g2', title: 'Annual Day 2026 Grand Stage', category: 'Annual Day', date: '2026-02-20', src: 'assets/gallery/annual-day.svg' },
      { id: 'g3', title: 'Inter-School Cricket Championship', category: 'Sports Day', date: '2026-01-28', src: 'assets/gallery/sports-day.svg' },
      { id: 'g4', title: 'Classical Dance & Tamil Festival', category: 'Cultural Festival', date: '2026-01-22', src: 'assets/gallery/cultural-festival.svg' },
      { id: 'g5', title: 'STEM & Robotics Science Expo', category: 'Science Exhibition', date: '2026-02-12', src: 'assets/gallery/science-exhibition.svg' }
    ];

    const notifications = [
      { id: 'n1', text: 'Pongal Celebration schedule updated by Karthik Raj.', time: '10 mins ago', unread: true },
      { id: 'n2', text: '15 new student registrations for Annual Day 2026.', time: '1 hour ago', unread: true },
      { id: 'n3', text: 'JBL Sound Systems booked for Cultural Dance Competition.', time: '3 hours ago', unread: true },
      { id: 'n4', text: 'Budget report for January approved by Administrator.', time: 'Yesterday', unread: false }
    ];

    const activities = [
      { id: 'a1', text: 'Karthik Raj approved Pongal Celebration schedule', time: '10 mins ago' },
      { id: 'a2', text: 'Priya Lakshmi added 50 Chairs to Annual Day resources', time: '45 mins ago' },
      { id: 'a3', text: 'Arjun Kumar assigned Santhosh Raj to Cricket Tournament', time: '2 hours ago' },
      { id: 'a4', text: 'Suresh Kumar updated Science Exhibition budget to ₹24,000', time: 'Yesterday' }
    ];

    return { users, events, registrations, schedules, resources, volunteers, transactions, gallery, notifications, activities };
  }

  // ==================== STATE MANAGEMENT ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn('Failed to parse LocalStorage state, resetting.', e);
    }
    const seed = createSeedState();
    saveState(seed);
    return seed;
  }

  function saveState(nextState = state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  }

  let state = loadState();
  let currentUser = null;

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) currentUser = JSON.parse(raw);
    } catch {
      currentUser = null;
    }
  }

  function saveSession(user) {
    currentUser = user;
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  }

  // ==================== HELPERS ====================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatINR(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function statusClass(status) {
    const s = String(status || '').toLowerCase();
    if (s.includes('open') || s.includes('available') || s.includes('present') || s.includes('completed')) return 'status-open';
    if (s.includes('progress') || s.includes('assigned')) return 'status-progress';
    if (s.includes('cancel') || s.includes('absent') || s.includes('maintenance') || s.includes('leave')) return 'status-cancelled';
    return 'status-planning';
  }

  function showToast(message, type = 'success') {
    const container = $('#toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'error' ? 'fa-circle-exclamation text-red' : 'fa-circle-check text-green';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3400);
  }

  function openConfirm(title, message, onOk) {
    $('#confirm-title').textContent = title;
    $('#confirm-message').textContent = message;
    confirmCallback = onOk;
    $('#confirm-modal').classList.remove('hidden');
  }

  function closeModal(modalEl) {
    if (modalEl) modalEl.classList.add('hidden');
  }

  function addActivity(text) {
    state.activities.unshift({ id: 'a' + Date.now(), text, time: 'Just now' });
    state.activities = state.activities.slice(0, 12);
    state.notifications.unshift({ id: 'n' + Date.now(), text, time: 'Just now', unread: true });
    state.notifications = state.notifications.slice(0, 15);
    saveState();
    renderNotifications();
  }

  function downloadCSV(filename, headers, rows) {
    const csvRows = [headers.join(',')];
    rows.forEach((r) => {
      const escaped = r.map((val) => `"${String(val ?? '').replace(/"/g, '""')}"`);
      csvRows.push(escaped.join(','));
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename}`);
  }

  function renderChart(canvasId, config) {
    if (typeof Chart === 'undefined') return;
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    if (charts[canvasId]) {
      charts[canvasId].destroy();
    }
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    Chart.defaults.color = isDark ? '#94A3B8' : '#6B7280';
    Chart.defaults.borderColor = isDark ? '#334155' : '#F3E8DD';
    charts[canvasId] = new Chart(canvas, config);
  }

  // ==================== THEME ====================
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeIcon(next);
    renderDashboardCharts();
    renderBudgetCharts();
    renderReports();
  }

  function updateThemeIcon(theme) {
    const btn = $('#theme-toggle-btn');
    if (btn) btn.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  }

  // ==================== AUTHENTICATION & ROLES ====================
  function showApp() {
    $('#auth-view').classList.add('hidden');
    $('#app-shell').classList.remove('hidden');

    const initials = currentUser.fullName
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    $('#sidebar-avatar').textContent = initials;
    $('#sidebar-username').textContent = currentUser.fullName;
    $('#sidebar-role').textContent = currentUser.role;

    applyRoleRestrictions();
    navigateTo('dashboard');
    renderNotifications();
  }

  function showAuth() {
    $('#app-shell').classList.add('hidden');
    $('#auth-view').classList.remove('hidden');
  }

  function applyRoleRestrictions() {
    const role = currentUser?.role || 'Volunteer';
    $$('.nav-item').forEach((btn) => {
      const allowed = (btn.dataset.roles || '').split(',');
      btn.classList.toggle('hidden', !allowed.includes(role));
    });
    $$('.hide-volunteer').forEach((el) => {
      el.classList.toggle('hidden', role === 'Volunteer');
    });
    $('#reset-data-btn').classList.toggle('hidden', role !== 'Admin');
  }

  function initAuthEvents() {
    $$('.auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('.auth-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.authTab;
        $('#login-form').classList.toggle('active', target === 'login');
        $('#register-form').classList.toggle('active', target === 'register');
      });
    });

    $$('.toggle-pw').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        const isPw = input.type === 'password';
        input.type = isPw ? 'text' : 'password';
        btn.innerHTML = isPw ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    });

    $$('.demo-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        $('#login-username').value = pill.dataset.user;
        $('#login-password').value = pill.dataset.pass;
        $('#login-form').dispatchEvent(new Event('submit'));
      });
    });

    $('#login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const username = $('#login-username').value.trim();
      const password = $('#login-password').value.trim();
      $('#login-username-err').textContent = username ? '' : 'Username is required';
      $('#login-password-err').textContent = password ? '' : 'Password is required';
      if (!username || !password) return;

      const found = state.users.find((u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
      if (!found) {
        $('#login-password-err').textContent = 'Invalid demo username or password';
        showToast('Invalid credentials. Try the demo buttons below.', 'error');
        return;
      }
      saveSession(found);
      showToast(`Welcome back, ${found.fullName}!`);
      showApp();
    });

    $('#register-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = $('#reg-fullname').value.trim();
      const username = $('#reg-username').value.trim();
      const email = $('#reg-email').value.trim();
      const password = $('#reg-password').value.trim();
      const role = $('#reg-role').value;

      $('#reg-fullname-err').textContent = fullName ? '' : 'Full name is required';
      $('#reg-username-err').textContent = username.length >= 3 ? '' : 'Min 3 characters';
      $('#reg-email-err').textContent = /\S+@\S+\.\S+/.test(email) ? '' : 'Valid email required';
      $('#reg-password-err').textContent = password.length >= 6 ? '' : 'Min 6 characters';

      if (!fullName || username.length < 3 || !/\S+@\S+\.\S+/.test(email) || password.length < 6) return;
      if (state.users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
        $('#reg-username-err').textContent = 'Username already exists';
        return;
      }

      const newUser = { id: 'u' + Date.now(), username, password, fullName, role, email };
      state.users.push(newUser);
      saveState();
      saveSession(newUser);
      showToast(`Account created! Signed in as ${fullName} (${role}).`);
      showApp();
    });

    $('#logout-btn').addEventListener('click', () => {
      saveSession(null);
      showAuth();
      showToast('Signed out successfully.');
    });

    $('#reset-data-btn').addEventListener('click', () => {
      openConfirm('Reset Demo Data', 'Restore all events, budgets, volunteers, and schedules to the default school sample data?', () => {
        state = createSeedState();
        saveState();
        renderAllCurrent();
        showToast('Demo data restored to defaults.');
      });
    });
  }

  // ==================== NAVIGATION ====================
  const SECTION_TITLES = {
    dashboard: 'Dashboard',
    events: 'Events Management',
    registrations: 'Registration Management',
    schedule: 'Schedule Planning',
    resources: 'Resource Management',
    volunteers: 'Volunteer Coordination',
    budget: 'Budget Tracking',
    gallery: 'Photo Gallery',
    calendar: 'Event Calendar',
    reports: 'Reports & Analytics'
  };

  function navigateTo(sectionId) {
    const role = currentUser?.role || 'Volunteer';
    const navBtn = $(`.nav-item[data-section="${sectionId}"]`);
    if (navBtn && !(navBtn.dataset.roles || '').split(',').includes(role)) {
      showToast('Access restricted for Volunteer role.', 'error');
      return;
    }

    $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.section === sectionId));
    $$('.page-section').forEach((s) => s.classList.toggle('active', s.id === `section-${sectionId}`));
    $('#page-title').textContent = SECTION_TITLES[sectionId] || 'Dashboard';

    // Close mobile sidebar
    $('#sidebar').classList.remove('open');
    $('#sidebar-backdrop').classList.remove('open');

    // Render target section
    if (sectionId === 'dashboard') renderDashboard();
    else if (sectionId === 'events') renderEvents();
    else if (sectionId === 'registrations') renderRegistrations();
    else if (sectionId === 'schedule') renderSchedule();
    else if (sectionId === 'resources') renderResources();
    else if (sectionId === 'volunteers') renderVolunteers();
    else if (sectionId === 'budget') renderBudget();
    else if (sectionId === 'gallery') renderGallery();
    else if (sectionId === 'calendar') renderCalendar();
    else if (sectionId === 'reports') renderReports();
  }

  function renderAllCurrent() {
    const active = $('.page-section.active');
    const id = active ? active.id.replace('section-', '') : 'dashboard';
    navigateTo(id);
  }

  // ==================== DASHBOARD MODULE ====================
  function computeBudgetTotals() {
    const totalBudget = state.transactions
      .filter((t) => t.type === 'Income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const totalExpenses = state.transactions
      .filter((t) => t.type === 'Expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    return { totalBudget, totalExpenses, remaining: totalBudget - totalExpenses };
  }

  function renderDashboard() {
    const totalEvents = state.events.length;
    const upcomingEvents = state.events.filter((e) => ['Planning', 'Open for Registration', 'In Progress'].includes(e.status)).length;
    const totalRegs = state.events.reduce((sum, e) => sum + Number(e.registeredCount || 0), 0);
    const totalVols = state.volunteers.length;
    const { totalBudget, totalExpenses } = computeBudgetTotals();

    const kpis = [
      { label: 'Total Events', val: String(totalEvents).padStart(2, '0'), icon: 'fa-calendar-days', cls: 'orange' },
      { label: 'Upcoming Events', val: String(upcomingEvents).padStart(2, '0'), icon: 'fa-clock', cls: 'blue' },
      { label: 'Total Registrations', val: totalRegs.toLocaleString('en-IN'), icon: 'fa-users', cls: 'green' },
      { label: 'Total Volunteers', val: String(totalVols).padStart(2, '0'), icon: 'fa-hands-helping', cls: 'amber' },
      { label: 'Total Budget', val: formatINR(totalBudget), icon: 'fa-wallet', cls: 'green' },
      { label: 'Total Expenses', val: formatINR(totalExpenses), icon: 'fa-receipt', cls: 'orange' }
    ];

    $('#dashboard-stats-grid').innerHTML = kpis
      .map(
        (k) => `
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">${k.label}</span>
          <div class="stat-icon ${k.cls}"><i class="fa-solid ${k.icon}"></i></div>
        </div>
        <div class="stat-value">${k.val}</div>
      </div>`
      )
      .join('');

    // Upcoming events list
    const upcoming = state.events
      .filter((e) => e.status !== 'Completed' && e.status !== 'Cancelled')
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 5);

    $('#dash-upcoming-events').innerHTML = upcoming.length
      ? upcoming
          .map(
            (ev) => `
        <div class="list-row" data-open-event="${ev.id}">
          <div>
            <div class="list-row-title">${escapeHtml(ev.title)}</div>
            <div class="list-row-sub"><i class="fa-regular fa-calendar"></i> ${ev.date} • ${escapeHtml(ev.venue)}</div>
          </div>
          <span class="status-badge ${statusClass(ev.status)}">${escapeHtml(ev.status)}</span>
        </div>`
          )
          .join('')
      : '<div class="empty-state"><i class="fa-regular fa-calendar-xmark"></i>No upcoming events</div>';

    // Budget Overview
    const pct = totalBudget > 0 ? Math.min(100, Math.round((totalExpenses / totalBudget) * 100)) : 0;
    $('#dash-budget-overview').innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <span>Utilized: <strong>${formatINR(totalExpenses)}</strong></span>
        <span>Remaining: <strong class="text-green">${formatINR(totalBudget - totalExpenses)}</strong></span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <p class="text-muted" style="margin-bottom:14px;">${pct}% of ${formatINR(totalBudget)} total annual school event budget utilized.</p>
      <div class="category-bars">
        ${['Venue Expenses', 'Food Expenses', 'Decoration', 'Equipment', 'Other Expenses']
          .map((cat) => {
            const amt = state.transactions.filter((t) => t.type === 'Expense' && t.category === cat).reduce((s, t) => s + Number(t.amount), 0);
            return `<div class="cat-bar-row"><div class="cat-bar-head"><span>${cat}</span><span>${formatINR(amt)}</span></div></div>`;
          })
          .join('')}
      </div>`;

    // Recent Registrations
    $('#dash-recent-registrations').innerHTML = state.registrations
      .slice(0, 5)
      .map((r) => {
        const ev = state.events.find((e) => e.id === r.eventId);
        return `
        <tr>
          <td><strong>${escapeHtml(r.name)}</strong></td>
          <td>${escapeHtml(ev ? ev.title : 'School Event')}</td>
          <td>${escapeHtml(r.cls)}</td>
          <td><span class="status-badge ${statusClass(r.attendance)}">${escapeHtml(r.attendance)}</span></td>
        </tr>`;
      })
      .join('');

    // Recent Activities
    $('#dash-recent-activities').innerHTML = state.activities
      .slice(0, 5)
      .map(
        (a) => `
      <div class="activity-item">
        <span class="activity-dot"></span>
        <div>
          <div>${escapeHtml(a.text)}</div>
          <span class="text-muted">${escapeHtml(a.time)}</span>
        </div>
      </div>`
      )
      .join('');

    renderDashboardCharts();
  }

  function renderDashboardCharts() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyCounts = new Array(12).fill(0);
    state.events.forEach((ev) => {
      const m = new Date(ev.date).getMonth();
      if (!isNaN(m)) monthlyCounts[m]++;
    });

    renderChart('dash-monthly-chart', {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Events',
            data: monthlyCounts,
            backgroundColor: '#F97316',
            borderRadius: 6
          }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    const catMap = {};
    state.events.forEach((ev) => {
      catMap[ev.category] = (catMap[ev.category] || 0) + 1;
    });

    renderChart('dash-category-chart', {
      type: 'doughnut',
      data: {
        labels: Object.keys(catMap),
        datasets: [
          {
            data: Object.values(catMap),
            backgroundColor: ['#F97316', '#16A34A', '#2563EB', '#D97706', '#9333EA', '#0D9488']
          }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
  }

  // ==================== EVENTS MODULE ====================
  function getFilteredEvents() {
    const q = $('#event-search').value.trim().toLowerCase();
    const cat = $('#event-filter-category').value;
    const status = $('#event-filter-status').value;
    const date = $('#event-filter-date').value;
    const sort = $('#event-sort').value;

    let list = state.events.filter((ev) => {
      const matchQ = !q || ev.title.toLowerCase().includes(q) || ev.venue.toLowerCase().includes(q) || ev.organizer.toLowerCase().includes(q);
      const matchCat = !cat || ev.category === cat;
      const matchSt = !status || ev.status === status;
      const matchDate = !date || ev.date === date;
      return matchQ && matchCat && matchSt && matchDate;
    });

    list.sort((a, b) => {
      if (sort === 'date-asc') return a.date.localeCompare(b.date);
      if (sort === 'date-desc') return b.date.localeCompare(a.date);
      if (sort === 'title-asc') return a.title.localeCompare(b.title);
      if (sort === 'budget-desc') return b.budget - a.budget;
      return 0;
    });
    return list;
  }

  function renderEvents() {
    const list = getFilteredEvents();
    const isVolunteer = currentUser?.role === 'Volunteer';
    const cardsEl = $('#events-cards-container');
    const tableWrap = $('#events-table-container');
    const tbody = $('#events-table-body');

    cardsEl.classList.toggle('hidden', currentEventView !== 'cards');
    tableWrap.classList.toggle('hidden', currentEventView !== 'table');

    if (!list.length) {
      const empty = '<div class="empty-state card" style="grid-column:1/-1;"><i class="fa-regular fa-calendar-xmark"></i>No events match your filters.</div>';
      cardsEl.innerHTML = empty;
      tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No events found.</td></tr>';
      return;
    }

    cardsEl.innerHTML = list
      .map((ev) => {
        const catShort = ev.category.split(' ')[0];
        return `
        <div class="event-card">
          <div class="event-card-banner cat-${catShort}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="chip" style="background:rgba(255,255,255,0.22);color:#fff;">${escapeHtml(ev.category)}</span>
              <span class="chip" style="background:#fff;color:#1F2937;">${escapeHtml(ev.status)}</span>
            </div>
            <h4 style="color:#fff;font-size:1.05rem;">${escapeHtml(ev.title)}</h4>
          </div>
          <div class="event-card-body">
            <p class="text-muted">${escapeHtml(ev.description.slice(0, 95))}${ev.description.length > 95 ? '...' : ''}</p>
            <div class="event-card-meta">
              <span><i class="fa-regular fa-calendar"></i> ${ev.date} (${ev.startTime} - ${ev.endTime})</span>
              <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(ev.venue)}</span>
              <span><i class="fa-solid fa-user-tie"></i> ${escapeHtml(ev.organizer)}</span>
              <span><i class="fa-solid fa-users"></i> ${ev.registeredCount} / ${ev.maxParticipants} • ${formatINR(ev.budget)}</span>
            </div>
          </div>
          <div class="event-card-footer">
            <button type="button" class="btn btn-outline btn-sm" data-open-event="${ev.id}">
              <i class="fa-regular fa-eye"></i> Details
            </button>
            ${
              isVolunteer
                ? ''
                : `<div class="table-actions">
                    <button type="button" class="icon-btn" data-edit-event="${ev.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
                    <button type="button" class="icon-btn" data-del-event="${ev.id}" title="Delete"><i class="fa-solid fa-trash text-red"></i></button>
                  </div>`
            }
          </div>
        </div>`;
      })
      .join('');

    tbody.innerHTML = list
      .map(
        (ev) => `
      <tr>
        <td><strong>${escapeHtml(ev.title)}</strong></td>
        <td>${escapeHtml(ev.category)}</td>
        <td>${ev.date}<br><span class="text-muted">${ev.startTime} - ${ev.endTime}</span></td>
        <td>${escapeHtml(ev.venue)}</td>
        <td>${ev.registeredCount} / ${ev.maxParticipants}</td>
        <td>${formatINR(ev.budget)}</td>
        <td><span class="status-badge ${statusClass(ev.status)}">${escapeHtml(ev.status)}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="icon-btn" data-open-event="${ev.id}" title="Details"><i class="fa-regular fa-eye"></i></button>
            ${
              isVolunteer
                ? ''
                : `<button type="button" class="icon-btn" data-edit-event="${ev.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
                   <button type="button" class="icon-btn" data-del-event="${ev.id}" title="Delete"><i class="fa-solid fa-trash text-red"></i></button>`
            }
          </div>
        </td>
      </tr>`
      )
      .join('');
  }

  function openEventModal(ev = null) {
    $('#event-modal-title').textContent = ev ? 'Edit Event' : 'Create New Event';
    $('#ev-id').value = ev ? ev.id : '';
    $('#ev-title').value = ev ? ev.title : '';
    $('#ev-category').value = ev ? ev.category : 'Celebrations';
    $('#ev-desc').value = ev ? ev.description : '';
    $('#ev-date').value = ev ? ev.date : '2026-02-15';
    $('#ev-start').value = ev ? ev.startTime : '09:00';
    $('#ev-end').value = ev ? ev.endTime : '13:00';
    $('#ev-venue').value = ev ? ev.venue : '';
    $('#ev-organizer').value = ev ? ev.organizer : 'Priya Lakshmi';
    $('#ev-max').value = ev ? ev.maxParticipants : 200;
    $('#ev-budget').value = ev ? ev.budget : 15000;
    $('#ev-status').value = ev ? ev.status : 'Open for Registration';
    $('#ev-speakers').value = ev && ev.speakers ? ev.speakers.join(', ') : '';
    $('#event-modal').classList.remove('hidden');
  }

  function openEventDetails(eventId) {
    const ev = state.events.find((e) => e.id === eventId);
    if (!ev) return;
    const sched = state.schedules[ev.id] || [];
    const parts = state.registrations.filter((r) => r.eventId === ev.id);

    $('#details-modal-title').textContent = ev.title;
    $('#event-details-body').innerHTML = `
      <div class="event-card-banner cat-${ev.category.split(' ')[0]}" style="border-radius:12px;margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="chip" style="background:rgba(255,255,255,0.22);color:#fff;">${escapeHtml(ev.category)}</span>
          <span class="chip" style="background:#fff;color:#1F2937;">${escapeHtml(ev.status)}</span>
        </div>
        <h2 style="color:#fff;">${escapeHtml(ev.title)}</h2>
      </div>
      <p style="margin-bottom:16px;">${escapeHtml(ev.description)}</p>
      <div class="grid-2" style="margin-bottom:16px;">
        <div class="card" style="margin:0;">
          <p><strong>Date:</strong> ${ev.date}</p>
          <p><strong>Time:</strong> ${ev.startTime} - ${ev.endTime}</p>
          <p><strong>Venue:</strong> ${escapeHtml(ev.venue)}</p>
          <p><strong>Organizer:</strong> ${escapeHtml(ev.organizer)}</p>
        </div>
        <div class="card" style="margin:0;">
          <p><strong>Registrations:</strong> ${ev.registeredCount} / ${ev.maxParticipants}</p>
          <p><strong>Budget:</strong> ${formatINR(ev.budget)}</p>
          <p><strong>Speakers / Guests:</strong> ${ev.speakers?.length ? escapeHtml(ev.speakers.join(', ')) : 'TBA'}</p>
        </div>
      </div>
      <h4 style="margin-bottom:8px;">Event Schedule</h4>
      ${
        sched.length
          ? `<table class="data-table" style="margin-bottom:16px;"><thead><tr><th>Time</th><th>Activity</th><th>Coordinator</th></tr></thead><tbody>${sched
              .map((s) => `<tr><td>${escapeHtml(s.time)}</td><td>${escapeHtml(s.activity)}</td><td>${escapeHtml(s.coordinator)}</td></tr>`)
              .join('')}</tbody></table>`
          : '<p class="text-muted" style="margin-bottom:16px;">No schedule items added yet.</p>'
      }
      <h4 style="margin-bottom:8px;">Registered Participants (${parts.length} shown)</h4>
      ${
        parts.length
          ? `<table class="data-table"><thead><tr><th>Reg ID</th><th>Name</th><th>Class</th><th>Attendance</th></tr></thead><tbody>${parts
              .map((p) => `<tr><td>${escapeHtml(p.regId)}</td><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.cls)}</td><td><span class="status-badge ${statusClass(p.attendance)}">${escapeHtml(p.attendance)}</span></td></tr>`)
              .join('')}</tbody></table>`
          : '<p class="text-muted">No individual participant rows recorded yet for this event.</p>'
      }
    `;
    $('#event-details-modal').classList.remove('hidden');
  }

  // ==================== REGISTRATIONS MODULE ====================
  function populateEventDropdowns() {
    const opts = state.events.map((e) => `<option value="${e.id}">${escapeHtml(e.title)}</option>`).join('');
    $('#reg-filter-event').innerHTML = `<option value="">All Events</option>${opts}`;
    $('#part-event').innerHTML = opts;
    $('#schedule-event-select').innerHTML = opts;
    if (state.events.some((e) => e.id === 'ev2')) {
      $('#schedule-event-select').value = 'ev2';
    }
  }

  function getFilteredRegistrations() {
    const q = $('#reg-search').value.trim().toLowerCase();
    const evId = $('#reg-filter-event').value;
    const type = $('#reg-filter-type').value;
    const att = $('#reg-filter-attendance').value;

    return state.registrations.filter((r) => {
      const matchQ = !q || r.name.toLowerCase().includes(q) || r.regId.toLowerCase().includes(q) || r.email.toLowerCase().includes(q);
      const matchEv = !evId || r.eventId === evId;
      const matchType = !type || r.type === type;
      const matchAtt = !att || r.attendance === att;
      return matchQ && matchEv && matchType && matchAtt;
    });
  }

  function renderRegistrations() {
    populateEventDropdowns();
    const list = getFilteredRegistrations();
    const tbody = $('#registrations-table-body');
    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="9" class="empty-state">No participants match your filters.</td></tr>';
      return;
    }

    tbody.innerHTML = list
      .map((r) => {
        const ev = state.events.find((e) => e.id === r.eventId);
        return `
        <tr>
          <td><strong>${escapeHtml(r.regId)}</strong></td>
          <td>${escapeHtml(r.name)}</td>
          <td>${escapeHtml(r.cls)}<br><span class="text-muted">${escapeHtml(r.dept)}</span></td>
          <td>${escapeHtml(r.email)}<br><span class="text-muted">${escapeHtml(r.phone)}</span></td>
          <td><span class="chip chip-orange">${escapeHtml(r.type)}</span></td>
          <td>${escapeHtml(ev ? ev.title : 'N/A')}</td>
          <td>${r.date}</td>
          <td>
            <select class="att-select" data-att-id="${r.id}" style="padding:4px 8px;width:auto;">
              <option value="Registered" ${r.attendance === 'Registered' ? 'selected' : ''}>Registered</option>
              <option value="Present" ${r.attendance === 'Present' ? 'selected' : ''}>Present</option>
              <option value="Absent" ${r.attendance === 'Absent' ? 'selected' : ''}>Absent</option>
            </select>
          </td>
          <td>
            <div class="table-actions">
              <button type="button" class="icon-btn" data-edit-part="${r.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="icon-btn" data-del-part="${r.id}" title="Remove"><i class="fa-solid fa-trash text-red"></i></button>
            </div>
          </td>
        </tr>`;
      })
      .join('');
  }

  function openParticipantModal(p = null) {
    populateEventDropdowns();
    $('#participant-modal-title').textContent = p ? 'Edit Participant' : 'Add Participant';
    $('#part-id').value = p ? p.id : '';
    $('#part-name').value = p ? p.name : '';
    $('#part-regid').value = p ? p.regId : `REG-2026-0${state.registrations.length + 11}`;
    $('#part-class').value = p ? p.cls : '';
    $('#part-dept').value = p ? p.dept : '';
    $('#part-email').value = p ? p.email : '';
    $('#part-phone').value = p ? p.phone : '';
    $('#part-type').value = p ? p.type : 'Student';
    $('#part-event').value = p ? p.eventId : state.events[0]?.id || '';
    $('#part-date').value = p ? p.date : new Date().toISOString().slice(0, 10);
    $('#part-attendance').value = p ? p.attendance : 'Registered';
    $('#participant-modal').classList.remove('hidden');
  }

  // ==================== SCHEDULE PLANNING MODULE ====================
  function renderSchedule() {
    if (!$('#schedule-event-select').options.length) populateEventDropdowns();
    const evId = $('#schedule-event-select').value || state.events[0]?.id;
    const ev = state.events.find((e) => e.id === evId);
    const items = state.schedules[evId] || [];
    const isVol = currentUser?.role === 'Volunteer';

    $('#schedule-event-title').textContent = ev ? `${ev.title} – Schedule` : 'Event Schedule';
    $('#schedule-count-chip').textContent = `${items.length} Activities`;

    const tbody = $('#schedule-table-body');
    if (!items.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-state">No activities scheduled for this event yet.</td></tr>';
      return;
    }

    tbody.innerHTML = items
      .map(
        (s) => `
      <tr>
        <td><strong>${escapeHtml(s.time)}</strong></td>
        <td>${escapeHtml(s.activity)}</td>
        <td>${escapeHtml(s.coordinator)}</td>
        <td>${escapeHtml(s.notes || '-')}</td>
        ${
          isVol
            ? ''
            : `<td>
                <div class="table-actions">
                  <button type="button" class="icon-btn" data-edit-sched="${s.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
                  <button type="button" class="icon-btn" data-del-sched="${s.id}" title="Delete"><i class="fa-solid fa-trash text-red"></i></button>
                </div>
              </td>`
        }
      </tr>`
      )
      .join('');
  }

  function openScheduleModal(item = null) {
    $('#schedule-modal-title').textContent = item ? 'Edit Schedule Activity' : 'Add Schedule Activity';
    $('#sched-id').value = item ? item.id : '';
    $('#sched-time').value = item ? item.time : '';
    $('#sched-activity').value = item ? item.activity : '';
    $('#sched-coordinator').value = item ? item.coordinator : '';
    $('#sched-notes').value = item ? item.notes || '' : '';
    $('#schedule-modal').classList.remove('hidden');
  }

  // ==================== RESOURCE MANAGEMENT MODULE ====================
  function renderResources() {
    const q = $('#resource-search').value.trim().toLowerCase();
    const st = $('#resource-filter-status').value;

    const total = state.resources.length;
    const avail = state.resources.filter((r) => r.status === 'Available').length;
    const booked = state.resources.filter((r) => r.status === 'Booked').length;
    const estCost = state.resources.reduce((s, r) => s + Number(r.cost || 0), 0);

    $('#resource-stats-grid').innerHTML = [
      { label: 'Total Resources', val: total, icon: 'fa-boxes-stacked', cls: 'orange' },
      { label: 'Available', val: avail, icon: 'fa-circle-check', cls: 'green' },
      { label: 'Booked', val: booked, icon: 'fa-bookmark', cls: 'amber' },
      { label: 'Total Est. Cost', val: formatINR(estCost), icon: 'fa-indian-rupee-sign', cls: 'blue' }
    ]
      .map(
        (k) => `<div class="stat-card"><div class="stat-top"><span class="stat-label">${k.label}</span><div class="stat-icon ${k.cls}"><i class="fa-solid ${k.icon}"></i></div></div><div class="stat-value">${k.val}</div></div>`
      )
      .join('');

    const list = state.resources.filter((r) => (!q || r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)) && (!st || r.status === st));
    const tbody = $('#resources-table-body');
    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No resources found.</td></tr>';
      return;
    }

    tbody.innerHTML = list
      .map(
        (r) => `
      <tr>
        <td><strong>${escapeHtml(r.name)}</strong></td>
        <td>${escapeHtml(r.category)}</td>
        <td>${r.qty}</td>
        <td>${r.available}</td>
        <td><span class="status-badge ${statusClass(r.status)}">${escapeHtml(r.status)}</span></td>
        <td>${escapeHtml(r.event || '-')}</td>
        <td>${formatINR(r.cost)}</td>
        <td>
          <div class="table-actions">
            <button type="button" class="icon-btn" data-edit-res="${r.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="icon-btn" data-del-res="${r.id}" title="Delete"><i class="fa-solid fa-trash text-red"></i></button>
          </div>
        </td>
      </tr>`
      )
      .join('');
  }

  function openResourceModal(res = null) {
    $('#resource-modal-title').textContent = res ? 'Edit Resource' : 'Add Resource';
    $('#res-id').value = res ? res.id : '';
    $('#res-name').value = res ? res.name : '';
    $('#res-category').value = res ? res.category : 'Venue';
    $('#res-qty').value = res ? res.qty : 1;
    $('#res-avail').value = res ? res.available : 1;
    $('#res-cost').value = res ? res.cost : 1000;
    $('#res-status').value = res ? res.status : 'Available';
    $('#res-event').value = res ? res.event || '' : '';
    $('#resource-modal').classList.remove('hidden');
  }

  // ==================== VOLUNTEER COORDINATION MODULE ====================
  function renderVolunteers() {
    const q = $('#volunteer-search').value.trim().toLowerCase();
    const avail = $('#volunteer-filter-avail').value;
    const taskSt = $('#volunteer-filter-task-status').value;
    const isVol = currentUser?.role === 'Volunteer';

    const list = state.volunteers.filter((v) => {
      const matchQ = !q || v.name.toLowerCase().includes(q) || v.task.toLowerCase().includes(q) || v.event.toLowerCase().includes(q);
      const matchA = !avail || v.avail === avail;
      const matchT = !taskSt || v.taskStatus === taskSt;
      return matchQ && matchA && matchT;
    });

    const grid = $('#volunteers-grid');
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state card" style="grid-column:1/-1;"><i class="fa-solid fa-users-slash"></i>No volunteers match your filters.</div>';
      return;
    }

    grid.innerHTML = list
      .map(
        (v) => `
      <div class="card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
            <div>
              <h4>${escapeHtml(v.name)}</h4>
              <span class="text-muted">${escapeHtml(v.role)}</span>
            </div>
            <span class="status-badge ${statusClass(v.avail)}">${escapeHtml(v.avail)}</span>
          </div>
          <p style="font-size:0.86rem;margin-bottom:6px;"><strong>Task:</strong> ${escapeHtml(v.task)}</p>
          <p class="text-muted"><i class="fa-regular fa-calendar"></i> ${escapeHtml(v.event)}</p>
          <p class="text-muted"><i class="fa-solid fa-phone"></i> ${escapeHtml(v.phone)}</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
          <select class="vol-status-select" data-vol-status-id="${v.id}" style="width:auto;padding:5px 10px;font-size:0.8rem;">
            <option value="Pending" ${v.taskStatus === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="In Progress" ${v.taskStatus === 'In Progress' ? 'selected' : ''}>In Progress</option>
            <option value="Completed" ${v.taskStatus === 'Completed' ? 'selected' : ''}>Completed</option>
          </select>
          ${
            isVol
              ? ''
              : `<div class="table-actions">
                  <button type="button" class="icon-btn" data-edit-vol="${v.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
                  <button type="button" class="icon-btn" data-del-vol="${v.id}" title="Delete"><i class="fa-solid fa-trash text-red"></i></button>
                </div>`
          }
        </div>
      </div>`
      )
      .join('');
  }

  function openVolunteerModal(v = null) {
    $('#volunteer-modal-title').textContent = v ? 'Edit Volunteer' : 'Add Volunteer';
    $('#vol-id').value = v ? v.id : '';
    $('#vol-name').value = v ? v.name : '';
    $('#vol-role').value = v ? v.role : 'Student Volunteer';
    $('#vol-phone').value = v ? v.phone : '';
    $('#vol-avail').value = v ? v.avail : 'Available';
    $('#vol-task').value = v ? v.task : '';
    $('#vol-event').value = v ? v.event : 'Pongal Celebration';
    $('#vol-task-status').value = v ? v.taskStatus : 'Pending';
    $('#volunteer-modal').classList.remove('hidden');
  }

  // ==================== BUDGET TRACKING MODULE ====================
  function renderBudget() {
    const { totalBudget, totalExpenses, remaining } = computeBudgetTotals();
    const pct = totalBudget > 0 ? Math.round((totalExpenses / totalBudget) * 100) : 0;

    $('#budget-stats-grid').innerHTML = [
      { label: 'Total Budget', val: formatINR(totalBudget), icon: 'fa-wallet', cls: 'green' },
      { label: 'Total Expenses', val: formatINR(totalExpenses), icon: 'fa-receipt', cls: 'orange' },
      { label: 'Remaining Balance', val: formatINR(remaining), icon: 'fa-piggy-bank', cls: 'blue' },
      { label: 'Utilization Rate', val: `${pct}%`, icon: 'fa-chart-pie', cls: 'amber' }
    ]
      .map(
        (k) => `<div class="stat-card"><div class="stat-top"><span class="stat-label">${k.label}</span><div class="stat-icon ${k.cls}"><i class="fa-solid ${k.icon}"></i></div></div><div class="stat-value">${k.val}</div></div>`
      )
      .join('');

    const tbody = $('#budget-table-body');
    tbody.innerHTML = state.transactions
      .map(
        (t) => `
      <tr>
        <td>${t.date}</td>
        <td><strong>${escapeHtml(t.desc)}</strong></td>
        <td>${escapeHtml(t.category)}</td>
        <td><span class="status-badge ${t.type === 'Income' ? 'status-open' : 'status-planning'}">${t.type}</span></td>
        <td class="${t.type === 'Income' ? 'text-green' : 'text-orange'}"><strong>${t.type === 'Income' ? '+' : '-'}${formatINR(t.amount)}</strong></td>
        <td>
          <div class="table-actions">
            <button type="button" class="icon-btn" data-edit-bud="${t.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="icon-btn" data-del-bud="${t.id}" title="Delete"><i class="fa-solid fa-trash text-red"></i></button>
          </div>
        </td>
      </tr>`
      )
      .join('');

    renderBudgetCharts();
  }

  function renderBudgetCharts() {
    const expCats = ['Venue Expenses', 'Food Expenses', 'Decoration', 'Equipment', 'Other Expenses'];
    const totals = expCats.map((c) => state.transactions.filter((t) => t.type === 'Expense' && t.category === c).reduce((s, t) => s + Number(t.amount), 0));
    const sumExp = totals.reduce((a, b) => a + b, 0) || 1;

    renderChart('budget-expense-chart', {
      type: 'doughnut',
      data: {
        labels: expCats,
        datasets: [{ data: totals, backgroundColor: ['#F97316', '#16A34A', '#D97706', '#2563EB', '#6B7280'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    $('#budget-category-summary').innerHTML = expCats
      .map((c, i) => {
        const p = Math.round((totals[i] / sumExp) * 100);
        return `
        <div class="cat-bar-row">
          <div class="cat-bar-head"><span>${c}</span><span>${formatINR(totals[i])} (${p}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
        </div>`;
      })
      .join('');
  }

  function openBudgetModal(tx = null, defaultType = 'Expense') {
    $('#budget-modal-title').textContent = tx ? 'Edit Transaction' : `Add ${defaultType}`;
    $('#bud-id').value = tx ? tx.id : '';
    $('#bud-type').value = tx ? tx.type : defaultType;
    $('#bud-category').value = tx ? tx.category : defaultType === 'Income' ? 'School Budget' : 'Venue Expenses';
    $('#bud-desc').value = tx ? tx.desc : '';
    $('#bud-amount').value = tx ? tx.amount : '';
    $('#bud-date').value = tx ? tx.date : new Date().toISOString().slice(0, 10);
    $('#budget-modal').classList.remove('hidden');
  }

  // ==================== PHOTO GALLERY MODULE ====================
  function renderGallery() {
    const isVol = currentUser?.role === 'Volunteer';
    const list = currentGalleryCat === 'All' ? state.gallery : state.gallery.filter((g) => g.category === currentGalleryCat);
    const grid = $('#gallery-grid');

    if (!list.length) {
      grid.innerHTML = '<div class="empty-state card" style="grid-column:1/-1;"><i class="fa-regular fa-images"></i>No photos in this category yet.</div>';
      return;
    }

    grid.innerHTML = list
      .map(
        (g) => `
      <div class="gallery-card">
        <img src="${g.src}" alt="${escapeHtml(g.title)}" class="gallery-thumb" data-lightbox="${g.id}" />
        <div class="gallery-info">
          <div>
            <strong style="font-size:0.9rem;display:block;">${escapeHtml(g.title)}</strong>
            <span class="text-muted">${escapeHtml(g.category)} • ${g.date}</span>
          </div>
          ${
            isVol
              ? ''
              : `<button type="button" class="icon-btn" data-del-photo="${g.id}" title="Delete Photo"><i class="fa-solid fa-trash text-red"></i></button>`
          }
        </div>
      </div>`
      )
      .join('');
  }

  // ==================== EVENT CALENDAR MODULE ====================
  function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    $('#cal-month-label').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayStr = new Date().toISOString().slice(0, 10);

    let html = '';
    for (let i = 0; i < firstDay; i++) {
      html += '<div class="cal-cell empty"></div>';
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayEvents = state.events.filter((e) => e.date === dateStr);
      html += `
        <div class="cal-cell ${dateStr === todayStr ? 'today' : ''}">
          <span class="cal-day-num">${d}</span>
          ${dayEvents.map((ev) => `<div class="cal-event-pill" data-open-event="${ev.id}" title="${escapeHtml(ev.title)}">${escapeHtml(ev.title)}</div>`).join('')}
        </div>`;
    }
    $('#calendar-days-grid').innerHTML = html;
  }

  // ==================== REPORTS & ANALYTICS MODULE ====================
  function renderReports() {
    const totalEvents = state.events.length;
    const totalRegs = state.events.reduce((s, e) => s + Number(e.registeredCount || 0), 0);
    const presentCount = state.registrations.filter((r) => r.attendance === 'Present').length;
    const completedTasks = state.volunteers.filter((v) => v.taskStatus === 'Completed').length;

    $('#reports-kpi-grid').innerHTML = [
      { label: 'Total Events', val: totalEvents, icon: 'fa-calendar', cls: 'orange' },
      { label: 'Total Participation', val: totalRegs.toLocaleString('en-IN'), icon: 'fa-users', cls: 'blue' },
      { label: 'Attendance Verified', val: `${presentCount} / ${state.registrations.length}`, icon: 'fa-user-check', cls: 'green' },
      { label: 'Volunteer Tasks Done', val: `${completedTasks} / ${state.volunteers.length}`, icon: 'fa-award', cls: 'amber' }
    ]
      .map(
        (k) => `<div class="stat-card"><div class="stat-top"><span class="stat-label">${k.label}</span><div class="stat-icon ${k.cls}"><i class="fa-solid ${k.icon}"></i></div></div><div class="stat-value">${k.val}</div></div>`
      )
      .join('');

    // 1. Participation Bar
    const topEvents = state.events.slice(0, 7);
    renderChart('rep-participation-chart', {
      type: 'bar',
      data: {
        labels: topEvents.map((e) => e.title.slice(0, 18)),
        datasets: [{ label: 'Registered', data: topEvents.map((e) => e.registeredCount), backgroundColor: '#F97316', borderRadius: 6 }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });

    // 2. Attendance Pie
    const attCounts = ['Present', 'Registered', 'Absent'].map((st) => state.registrations.filter((r) => r.attendance === st).length);
    renderChart('rep-attendance-chart', {
      type: 'pie',
      data: {
        labels: ['Present', 'Registered', 'Absent'],
        datasets: [{ data: attCounts, backgroundColor: ['#16A34A', '#F97316', '#DC2626'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    // 3. Monthly Line
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyCounts = new Array(12).fill(0);
    state.events.forEach((ev) => {
      const m = new Date(ev.date).getMonth();
      if (!isNaN(m)) monthlyCounts[m]++;
    });
    renderChart('rep-monthly-chart', {
      type: 'line',
      data: {
        labels: months,
        datasets: [{ label: 'Events per Month', data: monthlyCounts, borderColor: '#F97316', backgroundColor: 'rgba(249,115,22,0.15)', fill: true, tension: 0.35 }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });

    // 4. Volunteer Performance Doughnut
    const volCounts = ['Completed', 'In Progress', 'Pending'].map((st) => state.volunteers.filter((v) => v.taskStatus === st).length);
    renderChart('rep-expenses-chart', {
      type: 'doughnut',
      data: {
        labels: ['Completed', 'In Progress', 'Pending'],
        datasets: [{ data: volCounts, backgroundColor: ['#16A34A', '#2563EB', '#D97706'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });
  }

  // ==================== NOTIFICATIONS & GLOBAL SEARCH ====================
  function renderNotifications() {
    const unread = state.notifications.filter((n) => n.unread).length;
    const badge = $('#notif-badge');
    badge.textContent = unread;
    badge.classList.toggle('hidden', unread === 0);

    $('#notification-list').innerHTML = state.notifications
      .map(
        (n) => `
      <div class="notif-item ${n.unread ? 'unread' : ''}">
        <i class="fa-solid fa-bell"></i>
        <div>
          <div>${escapeHtml(n.text)}</div>
          <span class="text-muted">${escapeHtml(n.time)}</span>
        </div>
      </div>`
      )
      .join('');
  }

  function handleGlobalSearch(query) {
    const box = $('#global-search-results');
    const q = query.trim().toLowerCase();
    if (!q) {
      box.classList.add('hidden');
      return;
    }

    const hits = [];
    state.events.forEach((e) => {
      if (e.title.toLowerCase().includes(q)) hits.push({ label: e.title, tag: 'Event', action: () => openEventDetails(e.id) });
    });
    state.registrations.forEach((r) => {
      if (r.name.toLowerCase().includes(q)) hits.push({ label: r.name, tag: 'Participant', action: () => navigateTo('registrations') });
    });
    state.volunteers.forEach((v) => {
      if (v.name.toLowerCase().includes(q)) hits.push({ label: v.name, tag: 'Volunteer', action: () => navigateTo('volunteers') });
    });

    if (!hits.length) {
      box.innerHTML = '<div class="search-hit text-muted">No matching records</div>';
    } else {
      box.innerHTML = hits
        .slice(0, 7)
        .map((h, i) => `<div class="search-hit" data-hit-idx="${i}"><span>${escapeHtml(h.label)}</span><span class="chip chip-orange">${h.tag}</span></div>`)
        .join('');
      box.querySelectorAll('.search-hit[data-hit-idx]').forEach((el) => {
        el.addEventListener('click', () => {
          hits[Number(el.dataset.hitIdx)].action();
          box.classList.add('hidden');
          $('#global-search-input').value = '';
        });
      });
    }
    box.classList.remove('hidden');
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Sidebar & Navigation
    $$('.nav-item').forEach((btn) => btn.addEventListener('click', () => navigateTo(btn.dataset.section)));
    $$('[data-nav]').forEach((btn) => btn.addEventListener('click', () => navigateTo(btn.dataset.nav)));

    $('#mobile-menu-btn').addEventListener('click', () => {
      $('#sidebar').classList.add('open');
      $('#sidebar-backdrop').classList.add('open');
    });
    $('#sidebar-close').addEventListener('click', () => {
      $('#sidebar').classList.remove('open');
      $('#sidebar-backdrop').classList.remove('open');
    });
    $('#sidebar-backdrop').addEventListener('click', () => {
      $('#sidebar').classList.remove('open');
      $('#sidebar-backdrop').classList.remove('open');
    });

    // Topbar
    $('#theme-toggle-btn').addEventListener('click', toggleTheme);
    $('#topbar-new-event-btn').addEventListener('click', () => openEventModal());
    $('#notification-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      $('#notification-panel').classList.toggle('hidden');
    });
    $('#mark-all-read-btn').addEventListener('click', () => {
      state.notifications.forEach((n) => (n.unread = false));
      saveState();
      renderNotifications();
    });
    $('#global-search-input').addEventListener('input', (e) => handleGlobalSearch(e.target.value));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.notification-wrapper')) $('#notification-panel').classList.add('hidden');
      if (!e.target.closest('.global-search')) $('#global-search-results').classList.add('hidden');
    });

    // Quick Actions
    $$('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.quick;
        if (act === 'new-event') openEventModal();
        else if (act === 'new-registration') openParticipantModal();
        else if (act === 'new-expense') openBudgetModal(null, 'Expense');
        else if (act === 'view-schedule') navigateTo('schedule');
        else if (act === 'view-volunteers') navigateTo('volunteers');
        else if (act === 'view-reports') navigateTo('reports');
      });
    });

    // Modals close & confirm
    $$('.modal-close, .modal-backdrop').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.closest('.modal')));
    });
    $('#confirm-cancel-btn').addEventListener('click', () => closeModal($('#confirm-modal')));
    $('#confirm-ok-btn').addEventListener('click', () => {
      closeModal($('#confirm-modal'));
      if (confirmCallback) confirmCallback();
      confirmCallback = null;
    });

    // Events Module
    $('#add-event-btn').addEventListener('click', () => openEventModal());
    ['#event-search', '#event-filter-category', '#event-filter-status', '#event-filter-date', '#event-sort'].forEach((sel) => {
      $(sel).addEventListener('input', renderEvents);
    });
    $$('[data-event-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentEventView = btn.dataset.eventView;
        $$('[data-event-view]').forEach((b) => b.classList.toggle('active', b === btn));
        renderEvents();
      });
    });

    $('#event-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#ev-id').value;
      const title = $('#ev-title').value.trim();
      const desc = $('#ev-desc').value.trim();
      const date = $('#ev-date').value;
      const startTime = $('#ev-start').value;
      const endTime = $('#ev-end').value;
      const venue = $('#ev-venue').value.trim();
      const organizer = $('#ev-organizer').value.trim();
      const maxParticipants = Number($('#ev-max').value);
      const budget = Number($('#ev-budget').value);

      if (!title || !desc || !date || !startTime || !endTime || !venue || !organizer || maxParticipants < 1) {
        showToast('Please fill all required event fields.', 'error');
        return;
      }

      const payload = {
        id: id || 'ev' + Date.now(),
        title,
        description: desc,
        category: $('#ev-category').value,
        date,
        startTime,
        endTime,
        venue,
        organizer,
        maxParticipants,
        budget,
        status: $('#ev-status').value,
        speakers: $('#ev-speakers')
          .value.split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      };

      if (id) {
        const idx = state.events.findIndex((x) => x.id === id);
        if (idx > -1) state.events[idx] = { ...state.events[idx], ...payload };
        addActivity(`${currentUser.fullName} updated event "${title}"`);
        showToast('Event updated successfully.');
      } else {
        payload.registeredCount = 0;
        state.events.unshift(payload);
        addActivity(`${currentUser.fullName} created new event "${title}"`);
        showToast('Event created successfully.');
      }
      saveState();
      closeModal($('#event-modal'));
      renderAllCurrent();
    });

    // Delegated clicks for Events, Registrations, Schedule, Resources, Volunteers, Budget, Gallery
    document.addEventListener('click', (e) => {
      const openEv = e.target.closest('[data-open-event]');
      if (openEv) return openEventDetails(openEv.dataset.openEvent);

      const editEv = e.target.closest('[data-edit-event]');
      if (editEv) return openEventModal(state.events.find((x) => x.id === editEv.dataset.editEvent));

      const delEv = e.target.closest('[data-del-event]');
      if (delEv) {
        const ev = state.events.find((x) => x.id === delEv.dataset.delEvent);
        return openConfirm('Delete Event', `Delete "${ev?.title}"?`, () => {
          state.events = state.events.filter((x) => x.id !== delEv.dataset.delEvent);
          saveState();
          addActivity(`${currentUser.fullName} deleted event "${ev?.title}"`);
          renderAllCurrent();
          showToast('Event deleted.');
        });
      }

      const editPart = e.target.closest('[data-edit-part]');
      if (editPart) return openParticipantModal(state.registrations.find((x) => x.id === editPart.dataset.editPart));

      const delPart = e.target.closest('[data-del-part]');
      if (delPart) {
        const p = state.registrations.find((x) => x.id === delPart.dataset.delPart);
        return openConfirm('Remove Participant', `Remove "${p?.name}" from registrations?`, () => {
          state.registrations = state.registrations.filter((x) => x.id !== delPart.dataset.delPart);
          const ev = state.events.find((x) => x.id === p?.eventId);
          if (ev && ev.registeredCount > 0) ev.registeredCount--;
          saveState();
          renderRegistrations();
          showToast('Participant removed.');
        });
      }

      const editSched = e.target.closest('[data-edit-sched]');
      if (editSched) {
        const evId = $('#schedule-event-select').value;
        const item = (state.schedules[evId] || []).find((x) => x.id === editSched.dataset.editSched);
        return openScheduleModal(item);
      }

      const delSched = e.target.closest('[data-del-sched]');
      if (delSched) {
        const evId = $('#schedule-event-select').value;
        return openConfirm('Delete Activity', 'Remove this schedule activity?', () => {
          state.schedules[evId] = (state.schedules[evId] || []).filter((x) => x.id !== delSched.dataset.delSched);
          saveState();
          renderSchedule();
          showToast('Activity removed.');
        });
      }

      const editRes = e.target.closest('[data-edit-res]');
      if (editRes) return openResourceModal(state.resources.find((x) => x.id === editRes.dataset.editRes));

      const delRes = e.target.closest('[data-del-res]');
      if (delRes) {
        return openConfirm('Delete Resource', 'Remove this resource from inventory?', () => {
          state.resources = state.resources.filter((x) => x.id !== delRes.dataset.delRes);
          saveState();
          renderResources();
          showToast('Resource removed.');
        });
      }

      const editVol = e.target.closest('[data-edit-vol]');
      if (editVol) return openVolunteerModal(state.volunteers.find((x) => x.id === editVol.dataset.editVol));

      const delVol = e.target.closest('[data-del-vol]');
      if (delVol) {
        return openConfirm('Remove Volunteer', 'Remove this volunteer?', () => {
          state.volunteers = state.volunteers.filter((x) => x.id !== delVol.dataset.delVol);
          saveState();
          renderVolunteers();
          showToast('Volunteer removed.');
        });
      }

      const editBud = e.target.closest('[data-edit-bud]');
      if (editBud) return openBudgetModal(state.transactions.find((x) => x.id === editBud.dataset.editBud));

      const delBud = e.target.closest('[data-del-bud]');
      if (delBud) {
        return openConfirm('Delete Transaction', 'Delete this budget transaction?', () => {
          state.transactions = state.transactions.filter((x) => x.id !== delBud.dataset.delBud);
          saveState();
          renderBudget();
          showToast('Transaction deleted.');
        });
      }

      const lb = e.target.closest('[data-lightbox]');
      if (lb) {
        const g = state.gallery.find((x) => x.id === lb.dataset.lightbox);
        if (g) {
          $('#lightbox-title').textContent = g.title;
          $('#lightbox-img').src = g.src;
          $('#lightbox-meta').textContent = `${g.category} • ${g.date}`;
          $('#lightbox-modal').classList.remove('hidden');
        }
      }

      const delPhoto = e.target.closest('[data-del-photo]');
      if (delPhoto) {
        return openConfirm('Delete Photo', 'Remove this photo from the gallery?', () => {
          state.gallery = state.gallery.filter((x) => x.id !== delPhoto.dataset.delPhoto);
          saveState();
          renderGallery();
          showToast('Photo deleted.');
        });
      }
    });

    // Registrations filters & form
    $('#add-participant-btn').addEventListener('click', () => openParticipantModal());
    ['#reg-search', '#reg-filter-event', '#reg-filter-type', '#reg-filter-attendance'].forEach((sel) => {
      $(sel).addEventListener('input', renderRegistrations);
    });
    document.addEventListener('change', (e) => {
      if (e.target.matches('.att-select')) {
        const p = state.registrations.find((x) => x.id === e.target.dataset.attId);
        if (p) {
          p.attendance = e.target.value;
          saveState();
          showToast(`Attendance marked ${p.attendance} for ${p.name}.`);
        }
      }
      if (e.target.matches('.vol-status-select')) {
        const v = state.volunteers.find((x) => x.id === e.target.dataset.volStatusId);
        if (v) {
          v.taskStatus = e.target.value;
          saveState();
          showToast(`Task status updated to ${v.taskStatus}.`);
        }
      }
    });

    $('#participant-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#part-id').value;
      const name = $('#part-name').value.trim();
      const regId = $('#part-regid').value.trim();
      const cls = $('#part-class').value.trim();
      const dept = $('#part-dept').value.trim();
      const email = $('#part-email').value.trim();
      const phone = $('#part-phone').value.trim();
      const eventId = $('#part-event').value;

      if (!name || !regId || !cls || !dept || !email || !phone || !eventId) {
        showToast('Please complete all participant fields.', 'error');
        return;
      }

      const payload = {
        id: id || 'p' + Date.now(),
        regId,
        name,
        cls,
        dept,
        email,
        phone,
        type: $('#part-type').value,
        eventId,
        date: $('#part-date').value,
        attendance: $('#part-attendance').value
      };

      if (id) {
        const idx = state.registrations.findIndex((x) => x.id === id);
        if (idx > -1) state.registrations[idx] = payload;
        showToast('Participant updated.');
      } else {
        state.registrations.unshift(payload);
        const ev = state.events.find((x) => x.id === eventId);
        if (ev) ev.registeredCount++;
        addActivity(`${name} registered for ${ev ? ev.title : 'an event'}`);
        showToast('Participant registered.');
      }
      saveState();
      closeModal($('#participant-modal'));
      renderRegistrations();
    });

    $('#export-registrations-btn').addEventListener('click', () => {
      const rows = getFilteredRegistrations().map((r) => {
        const ev = state.events.find((e) => e.id === r.eventId);
        return [r.regId, r.name, r.cls, r.dept, r.email, r.phone, r.type, ev ? ev.title : '', r.date, r.attendance];
      });
      downloadCSV('eventschool_registrations.csv', ['Reg ID', 'Name', 'Class', 'Department', 'Email', 'Phone', 'Type', 'Event', 'Date', 'Attendance'], rows);
    });

    // Schedule
    $('#schedule-event-select').addEventListener('change', renderSchedule);
    $('#add-schedule-btn').addEventListener('click', () => openScheduleModal());
    $('#schedule-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const evId = $('#schedule-event-select').value;
      const id = $('#sched-id').value;
      const time = $('#sched-time').value.trim();
      const activity = $('#sched-activity').value.trim();
      const coordinator = $('#sched-coordinator').value.trim();
      const notes = $('#sched-notes').value.trim();
      if (!time || !activity || !coordinator) {
        showToast('Time, Activity, and Coordinator are required.', 'error');
        return;
      }
      if (!state.schedules[evId]) state.schedules[evId] = [];
      if (id) {
        const idx = state.schedules[evId].findIndex((x) => x.id === id);
        if (idx > -1) state.schedules[evId][idx] = { id, time, activity, coordinator, notes };
        showToast('Schedule activity updated.');
      } else {
        state.schedules[evId].push({ id: 's' + Date.now(), time, activity, coordinator, notes });
        showToast('Schedule activity added.');
      }
      saveState();
      closeModal($('#schedule-modal'));
      renderSchedule();
    });

    // Resources
    $('#add-resource-btn').addEventListener('click', () => openResourceModal());
    ['#resource-search', '#resource-filter-status'].forEach((s) => $(s).addEventListener('input', renderResources));
    $('#resource-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#res-id').value;
      const name = $('#res-name').value.trim();
      const qty = Number($('#res-qty').value);
      const available = Number($('#res-avail').value);
      const cost = Number($('#res-cost').value);
      if (!name || qty < 1 || available < 0) {
        showToast('Please enter valid resource details.', 'error');
        return;
      }
      const payload = {
        id: id || 'r' + Date.now(),
        name,
        category: $('#res-category').value,
        qty,
        available,
        cost,
        status: $('#res-status').value,
        event: $('#res-event').value.trim()
      };
      if (id) {
        const idx = state.resources.findIndex((x) => x.id === id);
        if (idx > -1) state.resources[idx] = payload;
        showToast('Resource updated.');
      } else {
        state.resources.unshift(payload);
        showToast('Resource added.');
      }
      saveState();
      closeModal($('#resource-modal'));
      renderResources();
    });

    // Volunteers
    $('#add-volunteer-btn').addEventListener('click', () => openVolunteerModal());
    ['#volunteer-search', '#volunteer-filter-avail', '#volunteer-filter-task-status'].forEach((s) => $(s).addEventListener('input', renderVolunteers));
    $('#volunteer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#vol-id').value;
      const name = $('#vol-name').value.trim();
      const role = $('#vol-role').value.trim();
      const phone = $('#vol-phone').value.trim();
      const task = $('#vol-task').value.trim();
      const event = $('#vol-event').value.trim();
      if (!name || !role || !phone || !task || !event) {
        showToast('Please complete all volunteer fields.', 'error');
        return;
      }
      const payload = {
        id: id || 'v' + Date.now(),
        name,
        role,
        phone,
        avail: $('#vol-avail').value,
        task,
        event,
        taskStatus: $('#vol-task-status').value
      };
      if (id) {
        const idx = state.volunteers.findIndex((x) => x.id === id);
        if (idx > -1) state.volunteers[idx] = payload;
        showToast('Volunteer updated.');
      } else {
        state.volunteers.unshift(payload);
        addActivity(`${currentUser.fullName} added volunteer ${name}`);
        showToast('Volunteer added.');
      }
      saveState();
      closeModal($('#volunteer-modal'));
      renderVolunteers();
    });

    // Budget
    $('#add-income-btn').addEventListener('click', () => openBudgetModal(null, 'Income'));
    $('#add-expense-btn').addEventListener('click', () => openBudgetModal(null, 'Expense'));
    $('#budget-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#bud-id').value;
      const desc = $('#bud-desc').value.trim();
      const amount = Number($('#bud-amount').value);
      const date = $('#bud-date').value;
      if (!desc || amount <= 0 || !date) {
        showToast('Please enter valid transaction details.', 'error');
        return;
      }
      const payload = {
        id: id || 't' + Date.now(),
        type: $('#bud-type').value,
        category: $('#bud-category').value,
        desc,
        amount,
        date
      };
      if (id) {
        const idx = state.transactions.findIndex((x) => x.id === id);
        if (idx > -1) state.transactions[idx] = payload;
        showToast('Transaction updated.');
      } else {
        state.transactions.unshift(payload);
        addActivity(`${currentUser.fullName} recorded ${payload.type}: ${formatINR(amount)}`);
        showToast('Transaction recorded.');
      }
      saveState();
      closeModal($('#budget-modal'));
      renderBudget();
    });

    $('#export-budget-btn').addEventListener('click', () => {
      const rows = state.transactions.map((t) => [t.date, t.desc, t.category, t.type, t.amount]);
      downloadCSV('eventschool_budget_report.csv', ['Date', 'Description', 'Category', 'Type', 'Amount (INR)'], rows);
    });

    // Gallery
    $$('#gallery-filter-pills .pill').forEach((p) => {
      p.addEventListener('click', () => {
        $$('#gallery-filter-pills .pill').forEach((x) => x.classList.remove('active'));
        p.classList.add('active');
        currentGalleryCat = p.dataset.galleryCat;
        renderGallery();
      });
    });
    $('#upload-photo-btn').addEventListener('click', () => {
      uploadedImageDataUrl = '';
      $('#gallery-form').reset();
      $('#gal-preview-box').classList.add('hidden');
      $('#gallery-modal').classList.remove('hidden');
    });
    $('#gal-file').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        uploadedImageDataUrl = reader.result;
        $('#gal-preview-img').src = uploadedImageDataUrl;
        $('#gal-preview-box').classList.remove('hidden');
      };
      reader.readAsDataURL(file);
    });
    $('#gallery-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#gal-title').value.trim();
      const category = $('#gal-category').value;
      if (!title || !uploadedImageDataUrl) {
        showToast('Please provide a title and select an image.', 'error');
        return;
      }
      state.gallery.unshift({
        id: 'g' + Date.now(),
        title,
        category,
        date: new Date().toISOString().slice(0, 10),
        src: uploadedImageDataUrl
      });
      saveState();
      closeModal($('#gallery-modal'));
      renderGallery();
      showToast('Photo uploaded to gallery.');
    });

    // Calendar
    $('#cal-prev-btn').addEventListener('click', () => {
      calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1);
      renderCalendar();
    });
    $('#cal-next-btn').addEventListener('click', () => {
      calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
      renderCalendar();
    });
    $('#cal-today-btn').addEventListener('click', () => {
      calendarDate = new Date();
      renderCalendar();
    });

    // Reports CSV exports
    $('#export-full-report-btn').addEventListener('click', () => {
      const rows = state.events.map((e) => [e.title, e.category, e.date, e.venue, e.organizer, e.registeredCount, e.maxParticipants, e.budget, e.status]);
      downloadCSV('eventschool_full_report.csv', ['Title', 'Category', 'Date', 'Venue', 'Organizer', 'Registered', 'Max', 'Budget (INR)', 'Status'], rows);
    });
    $$('[data-export-report]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.exportReport;
        if (type === 'participation') {
          downloadCSV('participation_report.csv', ['Event', 'Registered', 'Capacity'], state.events.map((e) => [e.title, e.registeredCount, e.maxParticipants]));
        } else if (type === 'attendance') {
          downloadCSV('attendance_report.csv', ['Reg ID', 'Name', 'Class', 'Attendance'], state.registrations.map((r) => [r.regId, r.name, r.cls, r.attendance]));
        } else if (type === 'monthly') {
          downloadCSV('monthly_events.csv', ['Event', 'Date', 'Category', 'Status'], state.events.map((e) => [e.title, e.date, e.category, e.status]));
        } else if (type === 'volunteers') {
          downloadCSV('volunteer_performance.csv', ['Name', 'Role', 'Event', 'Task', 'Status'], state.volunteers.map((v) => [v.name, v.role, v.event, v.task, v.taskStatus]));
        }
      });
    });
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAuthEvents();
    bindEvents();
    loadSession();
    if (currentUser) showApp();
    else showAuth();
  });
})();
