const HOMEROOM_TEACHERS_LIST = [
    { name: "이미림", grade: 1, classNum: 1 },
    { name: "김명숙", grade: 1, classNum: 2 },
    { name: "김남인", grade: 1, classNum: 3 },
    { name: "김미정", grade: 1, classNum: 4 },
    { name: "전소영", grade: 1, classNum: 5 },
    { name: "유화영", grade: 2, classNum: 1 },
    { name: "강진영", grade: 2, classNum: 2 },
    { name: "서현진", grade: 2, classNum: 3 },
    { name: "정선주", grade: 2, classNum: 4 },
    { name: "박인철", grade: 3, classNum: 1 },
    { name: "이영화", grade: 3, classNum: 2 },
    { name: "이영순", grade: 3, classNum: 3 },
    { name: "이진원", grade: 3, classNum: 4 },
    { name: "남정숙", grade: 3, classNum: 5 },
    { name: "김은영", grade: 4, classNum: 1 },
    { name: "조민희", grade: 4, classNum: 2 },
    { name: "김민정", grade: 4, classNum: 3 },
    { name: "류장민", grade: 4, classNum: 4 },
    { name: "손민호", grade: 4, classNum: 5 },
    { name: "임희선", grade: 5, classNum: 1 },
    { name: "정은정", grade: 5, classNum: 2 },
    { name: "최희주", grade: 5, classNum: 3 },
    { name: "이영진", grade: 5, classNum: 4 },
    { name: "박영수", grade: 5, classNum: 5 },
    { name: "김남이", grade: 6, classNum: 1 },
    { name: "여화진", grade: 6, classNum: 2 },
    { name: "황해나", grade: 6, classNum: 3 },
    { name: "김다솜", grade: 6, classNum: 4 },
    { name: "박은진", grade: 6, classNum: 5 },
    { name: "강성희", grade: 6, classNum: 6 }
];

const SPECIALIST_TEACHERS = [
    { name: "김신혜", subject: "4과학" },
    { name: "정지수", subject: "3과학/6도덕" },
    { name: "박한석", subject: "5과학/4도덕" },
    { name: "전성곤", subject: "6과학" },
    { name: "송주연", subject: "3/6영어" },
    { name: "장은애", subject: "4/5영어" },
    { name: "장원석", subject: "6체육" }
];

// Helper to get clean subject name based on teacher and grade
function getSubjectName(tName, grade) {
    if (tName === "김신혜") return "과학";
    if (tName === "전성곤") return "과학";
    if (tName === "송주연") return "영어";
    if (tName === "장은애") return "영어";
    if (tName === "장원석") return "체육";

    if (tName === "정지수") {
        if (grade === 3) return "과학";
        if (grade === 6) return "도덕";
        return "전담";
    }
    if (tName === "박한석") {
        if (grade === 5) return "과학";
        if (grade === 4) return "도덕";
        return "전담";
    }
    return "전담";
}

const SPECIALIST_SCHEDULES = {
    "김신혜": {
        Mon: [null, "4-6", "4-4", "4-5", null, null],
        Tue: [null, "4-3", "4-2", "4-1", null, null],
        Wed: ["4-6", "4-6", "4-5", "4-5", null, null],
        Thu: ["4-3", "4-3", "4-4", "4-4", null, null],
        Fri: ["4-2", "4-2", "4-1", "4-1", null, null]
    },
    "정지수": {
        Mon: ["3-1", "3-1", null, null, "6-6", null],
        Tue: ["3-2", "3-2", "3-3", "3-3", "6-2", null],
        Wed: ["3-4", "3-4", "3-1", "6-3", "6-1", null],
        Thu: ["3-5", "3-5", "3-5", "6-4", "6-5", null],
        Fri: [null, "3-4", "3-5", "6-4", null, null]
    },
    "박한석": {
        Mon: [null, "4-1", "4-2", "5-2", "5-2", null],
        Tue: [null, "4-5", "4-6", "4-3", null, null],
        Wed: ["4-4", "5-2", "5-4", "5-5", "5-3", null],
        Thu: ["5-1", "5-1", "5-1", "5-4", "5-4", null],
        Fri: [null, "5-5", "5-5", "5-3", "5-3", null]
    },
    "전성곤": {
        Mon: [null, "6-2", "6-2", "6-1", null, null],
        Tue: [null, "6-4", "6-4", "6-3", "6-3", null],
        Wed: [null, "6-6", "6-6", "6-5", "6-5", null],
        Thu: [null, "6-6", "6-5", "6-4", null, null],
        Fri: [null, "6-3", "6-2", "6-1", null, null]
    },
    "송주연": {
        Mon: ["3-2", "3-3", "6-3", "6-2", null, null],
        Tue: ["3-1", "3-5", "3-4", "6-5", "6-4", null],
        Wed: ["3-1", "3-5", "3-2", "6-1", null, null],
        Thu: ["3-4", "3-3", "6-6", "6-5", "6-4", null],
        Fri: ["6-3", "6-2", "6-1", "6-6", null, null]
    },
    "장은애": {
        Mon: ["5-4", "5-3", "5-2", "5-1", "5-5", null],
        Tue: ["4-2", "4-1", "4-3", "5-1", "5-3", null],
        Wed: ["4-4", "4-5", "4-6", "5-4", "5-2", null],
        Thu: ["4-1", "4-2", "4-3", "5-5", null, null],
        Fri: ["4-6", "4-4", "4-5", null, null, null]
    },
    "장원석": {
        Mon: [null, null, null, "6-5", "6-3", null],
        Tue: [null, null, null, "6-6", "6-2", null],
        Wed: [null, null, "6-3", "6-4", "6-1", null],
        Thu: [null, null, null, "6-2", "6-5", null],
        Fri: [null, null, null, null, "6-4", null]
    }
};

// --- Precompute Class Coverage Map ---
// CLASS_COVERAGE[grade][classNum][Day][periodIndex] = "Subject Name"
const CLASS_COVERAGE = {};

function initClassCoverage() {
    for (const [tName, sched] of Object.entries(SPECIALIST_SCHEDULES)) {
        for (const [day, periods] of Object.entries(sched)) {
            periods.forEach((clsStr, pIdx) => {
                if (!clsStr) return;
                const [g, c] = clsStr.split('-').map(Number);
                const properSubject = getSubjectName(tName, g);

                if (!CLASS_COVERAGE[g]) CLASS_COVERAGE[g] = {};
                if (!CLASS_COVERAGE[g][c]) CLASS_COVERAGE[g][c] = {};
                if (!CLASS_COVERAGE[g][c][day]) CLASS_COVERAGE[g][c][day] = [];
                // Store subject name
                CLASS_COVERAGE[g][c][day][pIdx] = properSubject;
            });
        }
    }
}
initClassCoverage();

// --- Time & Logic Utils ---

function time(str) {
    const [h, m] = str.split(':').map(Number);
    return h * 60 + m;
}

const SCHEDULES = {
    low: { // 1-2
        periods: [
            { start: time("09:00"), end: time("09:40") },
            { start: time("09:50"), end: time("10:30") },
            { start: time("10:50"), end: time("11:30") },
            { start: time("12:20"), end: time("13:00") },
            { start: time("13:00"), end: time("13:40") }
        ],
        lunch: { start: time("11:30"), end: time("12:20") }
    },
    mid: { // 3-4
        periods: [
            { start: time("09:00"), end: time("09:40") },
            { start: time("09:50"), end: time("10:30") },
            { start: time("10:40"), end: time("11:20") },
            { start: time("11:30"), end: time("12:10") },
            { start: time("13:00"), end: time("13:40") },
            { start: time("13:50"), end: time("14:30") }
        ],
        lunch: { start: time("12:10"), end: time("13:00") }
    },
    high: { // 5-6
        periods: [
            { start: time("09:00"), end: time("09:40") },
            { start: time("09:50"), end: time("10:30") },
            { start: time("10:40"), end: time("11:20") },
            { start: time("11:30"), end: time("12:10") },
            { start: time("12:20"), end: time("13:00") },
            { start: time("13:50"), end: time("14:30") }
        ],
        lunch: { start: time("13:00"), end: time("13:50") }
    }
};

const DAILY_PERIODS = {
    1: { Mon: 4, Tue: 5, Wed: 4, Thu: 5, Fri: 4 },
    2: { Mon: 4, Tue: 5, Wed: 4, Thu: 5, Fri: 4 },
    3: { Mon: 5, Tue: 6, Wed: 5, Thu: 6, Fri: 5 },
    4: { Mon: 5, Tue: 6, Wed: 5, Thu: 6, Fri: 5 },
    5: { Mon: 6, Tue: 6, Wed: 5, Thu: 6, Fri: 6 },
    6: { Mon: 6, Tue: 6, Wed: 5, Thu: 6, Fri: 6 }
};

function getScheduleType(grade) {
    if (grade <= 2) return 'low';
    if (grade <= 4) return 'mid';
    return 'high';
}

function getAbsoluteTime(grade, periodIdx) {
    const type = getScheduleType(grade);
    const schedule = SCHEDULES[type];
    if (periodIdx >= schedule.periods.length) return null;
    return schedule.periods[periodIdx];
}

// Check overlapping
function isOverlapping(slot1, slot2) {
    return Math.max(slot1.start, slot2.start) < Math.min(slot1.end, slot2.end);
}

// --- Main Availability Logic ---

// Returns { available: boolean, reason: string }
function getTeacherStatus(t, day, targetTimeSlot, targetGrade, targetClass) {
    // 1. If Homeroom Teacher
    if (!t.subject) {
        // Prevent subbing for own class
        if (t.grade === targetGrade && t.classNum === targetClass) {
            return { available: false, reason: "본인 학급" };
        }

        const type = getScheduleType(t.grade);
        const sched = SCHEDULES[type];

        // A. Lunch Check
        if (isOverlapping(targetTimeSlot, sched.lunch)) {
            return { available: false, reason: "점심시간" };
        }

        const myMaxPeriods = DAILY_PERIODS[t.grade][day];

        // If targetTimeSlot is NOT overlapping with any of their scheduled periods, they are free (After School)
        // Check if overlaps with ANY period 0..max-1
        let overlapsAny = false;
        let overlapsIdx = -1;

        for (let i = 0; i < myMaxPeriods; i++) {
            if (isOverlapping(targetTimeSlot, sched.periods[i])) {
                overlapsAny = true;
                overlapsIdx = i;
                break;
            }
        }

        if (!overlapsAny) {
            // No class overlap -> Free (After school or empty slot)
            return { available: true, reason: "수업종료" };
        }

        // B. If overlaps, check if covered by Specialist
        const subject = CLASS_COVERAGE[t.grade] &&
            CLASS_COVERAGE[t.grade][t.classNum] &&
            CLASS_COVERAGE[t.grade][t.classNum][day] &&
            CLASS_COVERAGE[t.grade][t.classNum][day][overlapsIdx];

        if (subject) {
            return { available: true, reason: subject };
        } else {
            return { available: false, reason: "수업중" };
        }
    }
    // 2. If Specialist Teacher
    else {
        // Use "Mid" schedule (3-6) for checking collisions
        const refSku = SCHEDULES['mid'];

        for (let i = 0; i < 6; i++) {
            const daySched = SPECIALIST_SCHEDULES[t.name][day];
            if (!daySched) continue;

            const busyClass = daySched[i];
            if (busyClass) {
                const pTime = refSku.periods[i];
                if (pTime && isOverlapping(targetTimeSlot, pTime)) {
                    return { available: false, reason: "수업중" };
                }
            }
        }
        return { available: true, reason: "공강" };
    }
}


// --- UI Handling ---
const gradeSelect = document.getElementById('grade');
const classSelect = document.getElementById('classNum');
const maxClasses = { 1: 5, 2: 4, 3: 5, 4: 6, 5: 5, 6: 6 };

function updateClasses() {
    const g = parseInt(gradeSelect.value);
    const max = maxClasses[g];
    classSelect.innerHTML = '';
    for (let i = 1; i <= max; i++) {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = `${i}반`;
        classSelect.appendChild(opt);
    }
}
gradeSelect.addEventListener('change', updateClasses);
updateClasses(); // init

const searchBtn = document.getElementById('searchBtn');
searchBtn.innerHTML = "교사 찾기 🧸";

function createBadge(badgeInfo) {
    // badgeInfo = { teacher: t, reason: string }
    const t = badgeInfo.teacher;
    const reason = badgeInfo.reason;

    const badge = document.createElement('span');
    let badgeClass = 'teacher-badge';
    let icon = '';
    let text = '';

    if (t.subject) {
        badgeClass += ' specialist';
        icon = '🎨';
        text = `${t.name} (${t.subject})`;
    } else {
        badgeClass += ' homeroom';
        icon = '🏫';
        // Add reason in parenthesis
        text = `${t.grade}-${t.classNum} ${t.name} (${reason})`;
    }

    badge.className = badgeClass;
    badge.innerHTML = `<span class="teacher-icon">${icon}</span> ${text}`;
    return badge;
}

// Helper to format minutes to HH:MM
function formatTime(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

document.getElementById('searchBtn').addEventListener('click', () => {
    const day = document.getElementById('day').value;
    const grade = parseInt(document.getElementById('grade').value);
    const classNum = parseInt(document.getElementById('classNum').value);
    const startP = parseInt(document.getElementById('startPeriod').value);
    const endP = parseInt(document.getElementById('endPeriod').value);

    // Combine all teachers
    const allTeachers = [...HOMEROOM_TEACHERS_LIST, ...SPECIALIST_TEACHERS];

    const tbody = document.querySelector('#resultTable tbody');
    tbody.innerHTML = '';

    for (let p = startP; p <= endP; p++) {
        const tr = document.createElement('tr');
        const tdPeriod = document.createElement('td');

        // Determine Absolute Time
        const absTime = getAbsoluteTime(grade, p - 1);

        // Format period cell
        let periodHTML = `<div style="font-size: 1.2rem; margin-bottom: 4px;">${p}교시</div>`;
        if (absTime) {
            const timeStr = `${formatTime(absTime.start)} ~ ${formatTime(absTime.end)}`;
            periodHTML += `<div style="font-size: 0.85rem; color: #6b7280; font-weight: 500;">${timeStr}</div>`;
        }
        tdPeriod.innerHTML = periodHTML;

        const tdTeachers = document.createElement('td');

        if (absTime) {
            // Map teachers to status objects
            const statuses = allTeachers.map(t => {
                const status = getTeacherStatus(t, day, absTime, grade, classNum);
                return { teacher: t, available: status.available, reason: status.reason };
            });

            const availableList = statuses.filter(s => s.available);

            if (availableList.length > 0) {
                const badgeList = document.createElement('div');
                badgeList.className = 'teacher-list';
                availableList.forEach(info => {
                    badgeList.appendChild(createBadge(info));
                });
                tdTeachers.appendChild(badgeList);
            } else {
                tdTeachers.innerHTML = '<span class="no-teacher">⚠️ 가용 교사 없음</span>';
            }
        } else {
            tdTeachers.innerHTML = '<span class="no-time">수업 시간 아님</span>';
        }

        tr.appendChild(tdPeriod);
        tr.appendChild(tdTeachers);
        tbody.appendChild(tr);
    }

    document.getElementById('resultsArea').style.display = 'block';

    // Hide the header as requested
    const resultsHeader = document.querySelector('#resultsArea h2');
    if (resultsHeader) resultsHeader.style.display = 'none';
});
