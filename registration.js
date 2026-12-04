Registration.js 


document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "clubRegistrations";

    function getRegistrations() {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    }

    function saveRegistrations(registrations) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
    }

    // Registration form
    const form = document.getElementById("registrationForm");

    if (form) {
        const clubChoice = document.getElementById("clubChoice");
        const params = new URLSearchParams(window.location.search);
        const requestedClub = params.get("club");

        if (requestedClub) {
            const optionExists = Array.from(clubChoice.options)
                .some(option => option.value === requestedClub);

            if (optionExists) {
                clubChoice.value = requestedClub;
            }
        }

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("studentName").value.trim();
            const department = document.getElementById("department").value;
            const email = document.getElementById("studentEmail").value.trim().toLowerCase();
            const club = clubChoice.value;
            const message = document.getElementById("formMessage");

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !department || !email || !club) {
                message.textContent = "Please fill in all the fields.";
                message.style.color = "red";
                return;
            }

            if (!emailPattern.test(email)) {
                message.textContent = "Please enter a valid email address.";
                message.style.color = "red";
                return;
            }

            const registrations = getRegistrations();

            const alreadyRegistered = registrations.some(function (item) {
                return item.email === email && item.club === club;
            });

            if (alreadyRegistered) {
                message.textContent = "You have already registered for this club.";
                message.style.color = "red";
                return;
            }

            registrations.push({
                id: Date.now().toString(),
                name: name,
                department: department,
                email: email,
                club: club,
                date: new Date().toLocaleDateString()
            });

            saveRegistrations(registrations);

            message.textContent = "Registration successful!";
            message.style.color = "green";

            form.reset();

            setTimeout(function () {
                window.location.href = "my-registrations.html";
            }, 1000);
        });
    }

    // Display registrations
    const tableBody = document.getElementById("registrationsTable");

    if (tableBody) {
        displayRegistrations();
    }

    function displayRegistrations() {
        const registrations = getRegistrations();
        const emptyMessage = document.getElementById("emptyMessage");
        const total = document.getElementById("registrationTotal");

        tableBody.innerHTML = "";

        total.textContent = "Total Registrations: " + registrations.length;
        emptyMessage.style.display =
            registrations.length === 0 ? "block" : "none";

        registrations.forEach(function (item) {
            const row = document.createElement("tr");

            const values = [
                item.name,
                item.department,
                item.email,
                item.club
            ];

            values.forEach(function (value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const cancelButton = document.createElement("button");

            cancelButton.textContent = "Cancel";
            cancelButton.className = "cancel-btn";

            cancelButton.addEventListener("click", function () {
                const confirmed = confirm(
                    "Are you sure you want to cancel this registration?"
                );

                if (confirmed) {
                    const updated = getRegistrations().filter(
                        registration => registration.id !== item.id
                    );

                    saveRegistrations(updated);
                    displayRegistrations();
                }
            });

            actionCell.appendChild(cancelButton);
            row.appendChild(actionCell);
            tableBody.appendChild(row);
        });
    }

});