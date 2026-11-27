// Event Data
const events = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Seminar Hall",
        description: "Learn HTML, CSS and JavaScript by building responsive web pages.",
        fee: 200,
        image: "images/workshop.jpg"
    },
    {
        id: 2,
        name: "Python Seminar",
        category: "Seminar",
        date: "2026-12-15",
        venue: "Auditorium",
        description: "Introduction to Python programming and modern real-world applications.",
        fee: 100,
        image: "images/seminar.jpg"
    },
    {
        id: 3,
        name: "Coding Competition",
        category: "Coding Competition",
        date: "2026-12-20",
        venue: "Computer Lab",
        description: "Test your problem-solving and programming skills against peers.",
        fee: 150,
        image: ""
    },
    {
        id: 4,
        name: "Arts Festival",
        category: "Cultural Event",
        date: "2026-12-25",
        venue: "College Ground",
        description: "Celebrate culture, music, dance, and creativity on campus.",
        fee: 0,
        image: "images/cultural_event.jpg"
    },
    {
        id: 5,
        name: "Career Guidance",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Conference Hall",
        description: "Explore career opportunities, resume building, and interview tips.",
        fee: 50,
        image: ""
    }
];

// Save events in localStorage
localStorage.setItem("events", JSON.stringify(events));

// Display Events
function displayEvents(eventList) {
    let container = document.getElementById("eventList");
    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (eventList.length === 0) {
        container.innerHTML = '<p class="no-events">No matching events found.</p>';
        return;
    }

    for (let i = 0; i < eventList.length; i++) {
        let event = eventList[i];
        let feeText = event.fee === 0 ? "Free" : "₹" + event.fee;

        let mediaHtml = event.image
            ? `<img src="${event.image}" alt="${event.name}" class="event-img">`
            : `<div class="event-placeholder"><span>${event.category}</span><strong>${event.name}</strong></div>`;

        container.innerHTML += `
            <article class="event-card">
                <div>
                    ${mediaHtml}
                    <h3>${event.name}</h3>
                    <p><strong>Category:</strong> ${event.category}</p>
                    <p><strong>Date:</strong> ${event.date}</p>
                    <p><strong>Venue:</strong> ${event.venue}</p>
                    <p><strong>Description:</strong> ${event.description}</p>
                    <p><strong>Fee:</strong> ${feeText}</p>
                </div>
                <div class="card-actions">
                    <button type="button" class="btn-secondary" onclick="viewDetails(${event.id})">
                        View Details
                    </button>
                    <button type="button" onclick="registerEvent(${event.id})">
                        Register Now
                    </button>
                </div>
            </article>
        `;
    }
}

// View Event Details
function viewDetails(id) {
    let event = events.find(function (e) {
        return e.id === id;
    });

    if (!event) {
        return;
    }

    document.getElementById("modalTitle").textContent = event.name;
    document.getElementById("modalCategory").textContent = event.category;
    document.getElementById("modalDate").textContent = event.date;
    document.getElementById("modalVenue").textContent = event.venue;
    document.getElementById("modalFee").innerText = event.fee === 0 ? "Free" : "₹" + event.fee;
    document.getElementById("modalDescription").textContent = event.description;

    let modalRegisterBtn = document.getElementById("modalRegisterBtn");
    modalRegisterBtn.onclick = function () {
        registerEvent(event.id);
    };

    document.getElementById("eventModal").style.display = "flex";
}

function closeEventModal() {
    document.getElementById("eventModal").style.display = "none";
}

function closeModalOnBackdrop(e) {
    if (e.target.id === "eventModal") {
        closeEventModal();
    }
}

// Register for Event
function registerEvent(id) {
    let event = events.find(function (e) {
        return e.id === id;
    });

    if (event) {
        localStorage.setItem("selectedEvent", event.name);
        window.location.href = "registration.html";
    }
}

// Combined Search and Category Filter
function filterAndSearchEvents() {
    var search = document.getElementById("searchInput").value.trim().toLowerCase();
    var category = document.getElementById("categoryFilter").value;

    let filtered = events.filter(function (event) {
        let matchesSearch = event.name.toLowerCase().includes(search);
        let matchesCategory = category === "All" || event.category === category;
        return matchesSearch && matchesCategory;
    });

    displayEvents(filtered);
}

// Initial Display
displayEvents(events);
