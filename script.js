
// ==========================================
// LIFEDROP FRONTEND JAVASCRIPT
// ==========================================


// STORAGE KEYS

const STORAGE = {
    donors: "lifedrop-donors",
    requests: "lifedrop-requests",
    theme: "lifedrop-theme",
    user: "lifedrop-demo-user"
};


// ==========================================
// COMMON FUNCTIONS
// ==========================================

// Get HTML element by ID

function byId(id) {
    return document.getElementById(id);
}


// Read saved data

function readData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}


// Save data

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}


// Safe HTML display

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (ch) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[ch];
    });
}


// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = byId("menuBtn");
const navLinks = byId("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
        });
    });
}


// ==========================================
// DARK MODE
// ==========================================

const themeBtn = byId("themeBtn");

// Load saved theme

if (localStorage.getItem(STORAGE.theme) === "dark") {
    document.body.classList.add("dark-mode");
}


// Update theme button

function updateThemeButton() {

    if (!themeBtn) return;

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }
}

updateThemeButton();


// Dark mode click

if (themeBtn) {

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDark =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            STORAGE.theme,
            isDark ? "dark" : "light"
        );

        updateThemeButton();
    });
}


// ==========================================
// DONOR REGISTRATION
// ==========================================

const registerForm = byId("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = byId("donorName")?.value.trim() || "";
        const phone = byId("donorPhone")?.value.trim() || "";
        const group = byId("donorGroup")?.value || "";
        const city = byId("donorCity")?.value.trim() || "";

        const consent = byId("donorConsent");

        const message = byId("registerMessage");

        if (!name || !phone || !group || !city) {

            if (message) {
                message.textContent = "Please fill in all fields.";
            }

            return;
        }

        if (consent && !consent.checked) {

            if (message) {
                message.textContent =
                    "Please accept the consent checkbox.";
            }

            return;
        }

        const donor = {
            id: Date.now(),
            name: name,
            phone: phone,
            group: group,
            city: city
        };

        try {

            const donors = readData(STORAGE.donors);

            donors.push(donor);

            saveData(STORAGE.donors, donors);

            if (message) {
                message.textContent =
                    "Donor registered successfully!";

                message.style.color = "green";
            }

            registerForm.reset();

        } catch (error) {

            if (message) {
                message.textContent =
                    "Unable to save donor. Please try again.";

                message.style.color = "red";
            }
        }

    });
}


// ==========================================
// DISPLAY DONORS
// ==========================================

function showDonors(donors, target) {

    if (!target) return;

    if (!donors || donors.length === 0) {

        target.innerHTML =
            '<p class="empty">No donor records found.</p>';

        return;
    }

    target.innerHTML = donors.map(function (donor) {

        return `
            <article class="result-card">

                <h3>${escapeHTML(donor.name)}</h3>

                <span class="blood-tag">
                    ${escapeHTML(donor.group)}
                </span>

                <p>📍 ${escapeHTML(donor.city)}</p>

                <p>☎ ${escapeHTML(donor.phone)}</p>

            </article>
        `;

    }).join("");
}


// ==========================================
// FIND DONOR
// ==========================================

const findForm = byId("findDonorForm");

if (findForm) {

    findForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const group =
            byId("bloodGroup")?.value.toLowerCase() || "";

        const city =
            byId("city")?.value.trim().toLowerCase() || "";

        const donors = readData(STORAGE.donors);

        const matches = donors.filter(function (donor) {

            const groupMatch =
                !group ||
                String(donor.group).toLowerCase() === group;

            const cityMatch =
                !city ||
                String(donor.city).toLowerCase().includes(city);

            return groupMatch && cityMatch;
        });

        showDonors(matches, byId("searchResults"));

    });


    // Clear search results

    findForm.addEventListener("reset", function () {

        const results = byId("searchResults");

        if (results) {
            results.innerHTML = "";
        }
    });
}


// ==========================================
// REQUEST BLOOD
// ==========================================

const requestForm = byId("requestForm");

if (requestForm) {

    requestForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const request = {

            id: Date.now(),

            patient: byId("patientName")?.value.trim() || "",

            group: byId("requestGroup")?.value || "",

            hospital: byId("hospital")?.value.trim() || "",

            city: byId("requestCity")?.value.trim() || "",

            phone: byId("contactPhone")?.value.trim() || "",

            note: byId("requestNote")?.value.trim() || "",

            date: new Date().toLocaleDateString()
        };


        if (
            !request.patient ||
            !request.group ||
            !request.hospital ||
            !request.city ||
            !request.phone
        ) {

            const message = byId("requestMessage");

            if (message) {
                message.textContent =
                    "Please fill in all required fields.";
            }

            return;
        }


        try {

            const requests = readData(STORAGE.requests);

            requests.push(request);

            saveData(STORAGE.requests, requests);

            const message = byId("requestMessage");

            if (message) {
                message.textContent =
                    "Blood request saved successfully!";

                message.style.color = "green";
            }

            requestForm.reset();

        } catch (error) {

            const message = byId("requestMessage");

            if (message) {
                message.textContent =
                    "Unable to save request. Please try again.";
            }
        }

    });
}


// ==========================================
// DEMO LOGIN
// ==========================================

const loginForm = byId("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email =
            byId("loginEmail")?.value.trim() || "";

        if (!email) {

            const message = byId("loginMessage");

            if (message) {
                message.textContent = "Please enter your email.";
            }

            return;
        }

        localStorage.setItem(STORAGE.user, email);

        const message = byId("loginMessage");

        if (message) {
            message.textContent = "Demo login successful!";
        }

        window.location.href = "dashboard.html";

    });
}


// ==========================================
// DASHBOARD
// ==========================================

if (byId("dashboardDonors")) {

    const donors = readData(STORAGE.donors);

    const requests = readData(STORAGE.requests);


    // Donor count

    const donorCount = byId("donorCount");

    if (donorCount) {
        donorCount.textContent = donors.length;
    }


    // Request count

    const requestCount = byId("requestCount");

    if (requestCount) {
        requestCount.textContent = requests.length;
    }


    // Display donors

    showDonors(
        donors,
        byId("dashboardDonors")
    );


    // Display requests

    const requestTarget = byId("dashboardRequests");

    if (requestTarget) {

        if (requests.length === 0) {

            requestTarget.innerHTML =
                '<p class="empty">No blood requests found.</p>';

        } else {

            requestTarget.innerHTML = requests.map(function (request) {

                return `
                    <article class="result-card">

                        <h3>${escapeHTML(request.patient)}</h3>

                        <span class="blood-tag">
                            ${escapeHTML(request.group)}
                        </span>

                        <p>🏥 ${escapeHTML(request.hospital)}</p>

                        <p>📍 ${escapeHTML(request.city)}</p>

                        <p>☎ ${escapeHTML(request.phone)}</p>

                        <small>${escapeHTML(request.date)}</small>

                    </article>
                `;

            }).join("");
        }
    }


    // ======================================
    // CLEAR ALL DATA
    // ======================================

    const clearBtn = byId("clearDataBtn");

    if (clearBtn) {

        clearBtn.addEventListener("click", function () {

            const confirmDelete = confirm(
                "Are you sure you want to delete all demo records?"
            );

            if (confirmDelete) {

                localStorage.removeItem(STORAGE.donors);

                localStorage.removeItem(STORAGE.requests);

                window.location.reload();
            }
        });
    }
}


// ==========================================
// END OF LIFEDROP JAVASCRIPT
// ==========================================
