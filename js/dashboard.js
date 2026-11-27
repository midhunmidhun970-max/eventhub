// Default events fallback if user opens My Registrations before Events page
const defaultEvents = [
    { id: 1, name: "Web Development Workshop", category: "Technical Workshop", date: "2026-12-10", venue: "Seminar Hall", description: "Learn HTML, CSS and JavaScript by building responsive web pages.", fee: 200 },
    { id: 2, name: "Python Seminar", category: "Seminar", date: "2026-12-15", venue: "Auditorium", description: "Introduction to Python programming and modern real-world applications.", fee: 100 },
    { id: 3, name: "Coding Competition", category: "Coding Competition", date: "2026-12-20", venue: "Computer Lab", description: "Test your problem-solving and programming skills against peers.", fee: 150 },
    { id: 4, name: "Arts Festival", category: "Cultural Event", date: "2026-12-25", venue: "College Ground", description: "Celebrate culture, music, dance, and creativity on campus.", fee: 0 },
    { id: 5, name: "Career Guidance", category: "Career Development", date: "2026-12-28", venue: "Conference Hall", description: "Explore career opportunities, resume building, and interview tips.", fee: 50 }
];

function getStoredEvents() {
    let stored = JSON.parse(localStorage.getItem("events"));
    if (!stored || stored.length === 0) {
        localStorage.setItem("events", JSON.stringify(defaultEvents));
        return defaultEvents;
    }
    return stored;
}

function getStoredRegistrations() {
    return JSON.parse(localStorage.getItem("registrations")) || [];
}

// Update Dashboard Statistics
function updateDashboard() {
    let events = getStoredEvents();
    let registrations = getStoredRegistrations();

    let totalEventsEl = document.getElementById("totalEvents");
    let totalRegEl = document.getElementById("totalRegistrations");
    let techEventsEl = document.getElementById("technicalEvents");
    let culturalEventsEl = document.getElementById("culturalEvents");
    let cancelledRegEl = document.getElementById("cancelledRegistrations");

    if (!totalEventsEl) {
        return;
    }

    let technicalCount = 0;
    let culturalCount = 0;

    for (let i = 0; i < events.length; i++) {
        if (events[i].category === "Technical Workshop" || events[i].category === "Coding Competition") {
            technicalCount++;
        } else if (events[i].category === "Cultural Event") {
            culturalCount++;
        }
    }

    let cancelledCount = 0;
    for (let j = 0; j < registrations.length; j++) {
        if (registrations[j].status === "Cancelled") {
            cancelledCount++;
        }
    }

    totalEventsEl.textContent = events.length;
    totalRegEl.textContent = registrations.length;
    techEventsEl.textContent = technicalCount;
    culturalEventsEl.textContent = culturalCount;
    cancelledRegEl.textContent = cancelledCount;
}

// Display Registrations Table
function displayRegistrations() {
    let tableBody = document.getElementById("registrationsTableBody");
    if (!tableBody) {
        return;
    }

    let registrations = getStoredRegistrations();
    tableBody.innerHTML = "";

    if (registrations.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding: 20px;">
                    No registrations found yet. <a href="registration.html">Register for an event</a>.
                </td>
            </tr>
        `;
        return;
    }

    for (let i = 0; i < registrations.length; i++) {
        let reg = registrations[i];
        let statusClass = reg.status === "Cancelled" ? "status-cancelled" : "status-confirmed";
        let cancelBtn = reg.status === "Cancelled"
            ? '<button type="button" class="btn-secondary" disabled>Cancelled</button>'
            : `<button type="button" class="btn-danger" onclick="cancelRegistration('${reg.id}')">Cancel</button>`;

        tableBody.innerHTML += `
            <tr>
                <td>${reg.id}</td>
                <td>${reg.name}</td>
                <td>${reg.email}</td>
                <td>${reg.event}</td>
                <td>${reg.date}</td>
                <td class="${statusClass}">${reg.status}</td>
                <td>
                    <button type="button" class="btn-secondary" onclick="viewRegistrationDetails('${reg.id}')">View Details</button>
                    ${cancelBtn}
                </td>
            </tr>
        `;
    }
}

// View Registered Event & Participant Details
function viewRegistrationDetails(regId) {
    let registrations = getStoredRegistrations();
    let events = getStoredEvents();

    let reg = registrations.find(function (item) {
        return item.id === regId;
    });

    if (!reg) {
        return;
    }

    let eventInfo = events.find(function (ev) {
        return ev.name === reg.event;
    });

    let eventDetailsHtml = eventInfo
        ? `
            <hr style="margin: 12px 0;">
            <p><strong>Event Category:</strong> ${eventInfo.category}</p>
            <p><strong>Event Date:</strong> ${eventInfo.date}</p>
            <p><strong>Event Venue:</strong> ${eventInfo.venue}</p>
            <p><strong>Fee:</strong> ${eventInfo.fee === 0 ? "Free" : "₹" + eventInfo.fee}</p>
          `
        : "";

    document.getElementById("regModalBody").innerHTML = `
        <p><strong>Registration ID:</strong> ${reg.id}</p>
        <p><strong>Participant Name:</strong> ${reg.name}</p>
        <p><strong>Email:</strong> ${reg.email}</p>
        <p><strong>Mobile:</strong> ${reg.mobile}</p>
        <p><strong>Department &amp; Year:</strong> ${reg.department} (${reg.year})</p>
        <p><strong>Selected Event:</strong> ${reg.event}</p>
        <p><strong>Interests:</strong> ${(reg.interests || []).join(", ")}</p>
        <p><strong>Registration Date:</strong> ${reg.date}</p>
        <p><strong>Status:</strong> ${reg.status}</p>
        ${eventDetailsHtml}
    `;

    document.getElementById("regModal").style.display = "flex";
}

function closeRegModal() {
    document.getElementById("regModal").style.display = "none";
}

function closeRegModalOnBackdrop(e) {
    if (e.target.id === "regModal") {
        closeRegModal();
    }
}

// Cancel Registration
function cancelRegistration(regId) {
    let confirmed = confirm("Are you sure you want to cancel registration " + regId + "?");
    if (!confirmed) {
        return;
    }

    let registrations = getStoredRegistrations();
    for (let i = 0; i < registrations.length; i++) {
        if (registrations[i].id === regId) {
            registrations[i].status = "Cancelled";
            break;
        }
    }

    localStorage.setItem("registrations", JSON.stringify(registrations));
    displayRegistrations();
    updateDashboard();
}

// Initialize Dashboard and Table on Page Load
updateDashboard();
displayRegistrations();
