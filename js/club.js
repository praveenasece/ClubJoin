document.addEventListener("DOMContentLoaded", function () {

    // Search and filter clubs
    const searchInput = document.getElementById("searchClub");
    const categoryFilter = document.getElementById("categoryFilter");
    const clubCards = document.querySelectorAll(".club-card");
    const noClubs = document.getElementById("noClubs");

    function filterClubs() {
        if (!searchInput || !categoryFilter) return;

        const searchText = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        let visibleCount = 0;

        clubCards.forEach(function (card) {
            const text = card.textContent.toLowerCase();
            const category = card.dataset.category;

            const matchesSearch = text.includes(searchText);
            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            if (matchesSearch && matchesCategory) {
                card.style.display = "flex";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        if (noClubs) {
            noClubs.style.display = visibleCount === 0 ? "block" : "none";
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterClubs);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterClubs);
    }

    // Club details data
    const clubs = {
        code: {
            name: "Code Club",
            icon: "💻",
            category: "Technical",
            description: "A community for students interested in programming, software development and coding competitions.",
            activities: ["Coding competitions", "Programming workshops", "Project development", "Peer learning"]
        },
        ai: {
            name: "AI Club",
            icon: "🤖",
            category: "Technical",
            description: "Explore artificial intelligence, machine learning and emerging technologies.",
            activities: ["AI workshops", "Machine learning projects", "Technical talks", "Innovation challenges"]
        },
        drama: {
            name: "Drama Club",
            icon: "🎭",
            category: "Cultural",
            description: "A place for students to express their creativity through acting and theatre.",
            activities: ["Stage performances", "Acting workshops", "Drama competitions", "Cultural events"]
        },
        sports: {
            name: "Sports Club",
            icon: "⚽",
            category: "Sports",
            description: "A club for students who enjoy sports, fitness and teamwork.",
            activities: ["Sports tournaments", "Team practice", "Fitness activities", "College competitions"]
        },
        arts: {
            name: "Arts Club",
            icon: "🎨",
            category: "Arts",
            description: "A creative space for students interested in art, painting and design.",
            activities: ["Drawing sessions", "Painting workshops", "Art exhibitions", "Design competitions"]
        },
        social: {
            name: "Social Service Club",
            icon: "🤝",
            category: "Social",
            description: "Join students who want to help communities and make a positive difference.",
            activities: ["Community volunteering", "Awareness campaigns", "Donation drives", "Social initiatives"]
        }
    };

    const params = new URLSearchParams(window.location.search);
    const selectedClub = params.get("club");
    const club = clubs[selectedClub];

    if (club && document.getElementById("detailName")) {
        document.getElementById("detailIcon").textContent = club.icon;
        document.getElementById("detailCategory").textContent = club.category;
        document.getElementById("detailName").textContent = club.name;
        document.getElementById("detailDescription").textContent = club.description;

        const activitiesList = document.getElementById("detailActivities");
        activitiesList.innerHTML = "";

        club.activities.forEach(function (activity) {
            const item = document.createElement("li");
            item.textContent = activity;
            activitiesList.appendChild(item);
        });

        document.getElementById("joinClubBtn").href =
            "register.html?club=" + encodeURIComponent(club.name);
    }
});