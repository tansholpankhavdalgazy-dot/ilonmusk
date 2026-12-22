const musicBtn = document.getElementById("music-btn");
const bgAudio = document.getElementById("bg-audio");

musicBtn.addEventListener("click", function () {
    if (bgAudio.paused) {
        bgAudio.play();
        musicBtn.textContent = "🔊 Music: On";
    } else {
        bgAudio.pause();
        musicBtn.textContent = "🎵 Music: Off";
    }
});

const planetDetails = {
    Mercury: "Mercury is the smallest planet in the Solar System and the closest to the Sun. Its surface is covered with numerous craters, making it resemble Earth’s Moon. The planet has almost no atmosphere to retain heat, so its temperatures change dramatically between day and night. Despite being closest to the Sun, Mercury is not the hottest planet. It has a large iron core and a rocky surface, making it an important object for studying the formation and internal structure of terrestrial planets.",
    Venus: "Venus is the second planet from the Sun and is similar to Earth in size, but its environment is extremely different. Its thick atmosphere consists mainly of carbon dioxide, which traps heat through an intense greenhouse effect. As a result, Venus is the hottest planet in the Solar System. Its surface is hidden beneath dense clouds of sulfuric acid, and atmospheric pressure is extremely high. Venus demonstrates how atmospheric composition and climate can transform a planet into a world with conditions very different from those on Earth.",
    Earth: "Earth is the third planet from the Sun and the only world currently known to support life. Its surface contains vast oceans, continents, and diverse natural environments. The atmosphere provides essential gases, helps regulate temperature, and protects the planet from harmful radiation. Liquid water, suitable temperatures, and a protective magnetic field contribute to Earth’s habitability. The interaction between its atmosphere, oceans, land, and living organisms makes Earth a unique and complex planetary system.",
    Mars: "Mars is the fourth planet from the Sun and is often called the Red Planet because iron minerals on its surface have oxidized, creating its characteristic reddish color. It has a thin atmosphere composed mainly of carbon dioxide and is much colder than Earth. Mars contains enormous volcanoes, deep valleys, and landscapes that provide evidence of ancient water activity. Scientists study Mars to understand its geological history, changing climate, and the possibility that conditions in its distant past may have been suitable for life.",
    Jupiter: "Jupiter is the largest planet in the Solar System and a gas giant composed mainly of hydrogen and helium. Its atmosphere contains colorful cloud bands and enormous storms, including the famous Great Red Spot. Jupiter has a powerful magnetic field and an extensive system of moons with different characteristics. Some of these moons, such as Europa, may contain oceans beneath their icy surfaces. The planet’s immense size, atmospheric activity, and surrounding moons make it an important object for understanding giant planets and their influence on planetary systems.",
    Saturn: "Saturn is the second-largest planet in the Solar System and is famous for its spectacular ring system. It is a gas giant composed mainly of hydrogen and helium, with a deep atmosphere and no solid surface like Earth’s. Its rings consist of countless particles of ice, rock, and dust that orbit the planet. Saturn also has many moons, including Titan, which possesses a thick atmosphere and lakes of liquid methane and ethane. Its rings and moons provide valuable opportunities to study gravity, planetary environments, and the evolution of celestial bodies.",
    Uranus: "Uranus is the seventh planet from the Sun and is classified as an ice giant. Its blue-green color comes from methane in its atmosphere, which absorbs red light and reflects more blue-green light. Uranus is unusual because it rotates on its side, with an axial tilt of approximately 98 degrees. This creates extreme seasonal conditions, with some regions experiencing long periods of sunlight or darkness. The planet has a cold atmosphere, faint rings, and numerous moons. Its unusual rotation and distant location make it an important subject in planetary science.",
    Neptune: "Neptune is the eighth and farthest planet from the Sun. It is an ice giant with a deep blue appearance and an atmosphere containing hydrogen, helium, and methane. Despite receiving very little solar energy, Neptune experiences powerful winds and large atmospheric storms. It takes approximately 165 Earth years to complete one orbit around the Sun, making its year exceptionally long. Neptune also has a system of moons, including Triton, which moves around the planet in the opposite direction to its rotation. Its distant and dynamic environment offers valuable insights into the structure and evolution of ice giant planets."
};

const modal = document.getElementById("planet-modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const closeModal = document.getElementById("close-modal");

document.querySelectorAll(".learn-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const planetName = btn.getAttribute("data-planet");
        modalTitle.textContent = planetName;
        modalText.textContent = planetDetails[planetName];
        modal.style.display = "flex";
    });
});

closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

window.addEventListener("click", function (e) {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Planetary data based on NASA fact sheets
const planets = [
    { order: 1, name: "Mercury", type: "Terrestrial", tempNum: 167, tempText: "167°C (333°F)", day: "4222.6 h", distance: "58 million km (36 million mi)" },
    { order: 2, name: "Venus", type: "Terrestrial", tempNum: 464, tempText: "464°C (867°F)", day: "2802.0 h", distance: "108 million km (67.2 million mi)" },
    { order: 3, name: "Earth", type: "Terrestrial", tempNum: 15, tempText: "15°C (59°F)", day: "24.0 h", distance: "149.7 million km (93 million mi)" },
    { order: 4, name: "Mars", type: "Terrestrial", tempNum: -65, tempText: "-65°C (-85°F)", day: "24.7 h", distance: "227.9 million km (141.6 million mi)" },
    { order: 5, name: "Jupiter", type: "Gas Giant", tempNum: -110, tempText: "-110°C (-166°F)", day: "9.9 h", distance: "778 million km (483.7 million mi)" },
    { order: 6, name: "Saturn", type: "Gas Giant", tempNum: -140, tempText: "-140°C (-220°F)", day: "10.7 h", distance: "1.4 billion km (889.8 million mi)" },
    { order: 7, name: "Uranus", type: "Ice Giant", tempNum: -195, tempText: "-195°C (-320°F)", day: "17.2 h", distance: "2.9 billion km (1.8 billion mi)" },
    { order: 8, name: "Neptune", type: "Ice Giant", tempNum: -200, tempText: "-200°C (-330°F)", day: "16.1 h", distance: "4.5 billion km (2.8 billion mi)" }
];

const tableBody = document.getElementById("table-body");
const searchInput = document.getElementById("search-input");
const typeFilter = document.getElementById("type-filter");
const sortSelect = document.getElementById("sort-select");

function renderTable() {
    const query = searchInput.value.toLowerCase();
    const type = typeFilter.value;
    const sortBy = sortSelect.value;

    let filtered = planets.filter(function (p) {
        const matchSearch = p.name.toLowerCase().includes(query) ||
                            p.type.toLowerCase().includes(query) ||
                            p.tempText.toLowerCase().includes(query);
        const matchType = (type === "all") || (p.type === type);
        return matchSearch && matchType;
    });

    filtered.sort(function (a, b) {
        if (sortBy === "temp-desc") return b.tempNum - a.tempNum;
        if (sortBy === "temp-asc") return a.tempNum - b.tempNum;
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return a.order - b.order;
    });

    tableBody.innerHTML = "";
    for (let i = 0; i < filtered.length; i++) {
        const p = filtered[i];
        tableBody.innerHTML +=
            "<tr>" +
            "<td><strong>" + p.name + "</strong></td>" +
            "<td>" + p.type + "</td>" +
            "<td>" + p.tempText + "</td>" +
            "<td>" + p.day + "</td>" +
            "<td>" + p.distance + "</td>" +
            "</tr>";
    }
}

renderTable();
searchInput.addEventListener("input", renderTable);
typeFilter.addEventListener("change", renderTable);
sortSelect.addEventListener("change", renderTable);

const facts = [
    "Saturn's rings are made up of trillions of individual pieces of ice and small amounts of rock.",
    "Neutron stars colliding release energy greater than a supernova and produce heavy elements like uranium.",
    "Meteors move at hypersonic speeds through Earth's atmosphere, creating ram pressure that superheats air and vaporises the meteoroid.",
    "Most stars look white to our eyes, but photos show most have a noticeable colour (red stars are coolest, blue stars are hottest).",
    "Venus takes about 243.025 Earth days to rotate once and 224.7 Earth days to orbit the Sun.",
    "Mars has an average temperature of roughly -65°C, the same as the South Pole (minus the penguins).",
    "Jupiter is the biggest planet and shaped how the solar system looks; early on, Uranus's and Neptune's orbits were switched.",
    "Bigger stars have shorter lifespans: blue supergiants live for 10 million years, red dwarfs last trillions, and our Sun will last 10 billion years.",
    "Near the young Sun, only rocky material could withstand the heat, forming Mercury, Venus, Earth, and Mars."
];

const factsList = document.getElementById("facts-list");
for (let i = 0; i < facts.length; i++) {
    factsList.innerHTML += "<div class='fact-card'>✦ " + facts[i] + "</div>";
}

// 1) AstroBot AI
const qaList = [
    { q: "What is the Solar System?", a: "The Solar System consists of the Sun, eight planets, their moons, and other objects such as asteroids and comets." },
    { q: "What is the Sun?", a: "The Sun is a star at the center of our Solar System. It provides Earth with light and heat." },
    { q: "Which planet is called the Red Planet?", a: "Mars is called the Red Planet because iron minerals in its soil give it a reddish color." },
    { q: "Which planet has the most famous rings?", a: "Saturn is famous for its beautiful rings made mainly of ice, rock, and dust." },
    { q: "What is the largest planet in the Solar System?", a: "Jupiter is the largest planet in the Solar System. It is a gas giant." },
    { q: "Why does the Moon shine?", a: "The Moon does not produce its own light. It reflects sunlight toward Earth." },
    { q: "What is a galaxy?", a: "A galaxy is a huge system of stars, gas, dust, and dark matter held together by gravity." },
    { q: "What is a black hole?", a: "A black hole is a region of space with extremely strong gravity. Nothing can escape from inside its event horizon, not even light." },
    { q: "Why do astronauts float in space?", a: "Astronauts float because they and their spacecraft are in continuous free fall around Earth, creating the feeling of weightlessness." },
    { q: "Why is Earth suitable for life?", a: "Earth has liquid water, a suitable temperature, and an atmosphere that supports life." },
    { q: "Which planet is the farthest from the Sun?", a: "Neptune is the eighth and farthest planet from the Sun in our Solar System." },
    { q: "What is a shooting star?", a: "A shooting star is a meteor. It is a bright streak of light created when a small space object enters Earth’s atmosphere." },
    { q: "Which planet is the hottest?", a: "Venus is the hottest planet because its thick atmosphere traps heat." },
    { q: "How old is the universe?", a: "The universe is approximately 13.8 billion years old." },
    { q: "Can humans live on Mars?", a: "Humans cannot live on Mars without special equipment. Scientists are studying how future missions could make living there possible." }
];

const chatBox = document.getElementById("chat-box");
const quickQuestions = document.getElementById("quick-questions");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function addUserMsg(text) {
    chatBox.innerHTML += "<div class='user-msg'>" + escapeHtml(text) + "</div>";
    chatBox.scrollTop = chatBox.scrollHeight;
}

function addBotMsg(text) {
    chatBox.innerHTML += "<div class='bot-msg'>" + escapeHtml(text) + "</div>";
    chatBox.scrollTop = chatBox.scrollHeight;
}

for (let i = 0; i < qaList.length; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "q-btn";
    btn.textContent = qaList[i].q;
    btn.addEventListener("click", function () {
        addUserMsg(qaList[i].q);
        addBotMsg(qaList[i].a);
    });
    quickQuestions.appendChild(btn);
}

chatForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    addUserMsg(text);
    const lower = text.toLowerCase();
    let answer = "I don't have a fixed answer for that in my list yet. Try one of the quick questions above or ask the NASA Agent Router on the right.";

    for (let i = 0; i < qaList.length; i++) {
        if (lower.includes(qaList[i].q.toLowerCase().replace("?", "")) ||
            qaList[i].q.toLowerCase().includes(lower)) {
            answer = qaList[i].a;
            break;
        }
    }

    addBotMsg(answer);
    chatInput.value = "";
});

// 2) NASA Agent Router + live APOD (api.nasa.gov)
// Перед публикацией в публичный GitHub лучше вернуть "DEMO_KEY"
const NASA_API_KEY = "JMHnphCCGGHKMBKjgktGwnNMqCgqmrRfmGbRbnMb";

async function fetchNasaApod() {
    const url = "https://api.nasa.gov/planetary/apod?api_key=" + encodeURIComponent(NASA_API_KEY);
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("NASA API error: " + response.status);
    }
    return await response.json();
}

const nasaKnowledgeRoutes = [
    { keys: ["europa", "europian"], title: "Europa (Jupiter's Moon)", url: "https://science.nasa.gov/jupiter/moons/europa/", note: "Icy moon of Jupiter with a subsurface saltwater ocean." },
    { keys: ["mercury"], title: "Mercury", url: "https://science.nasa.gov/mercury/", note: "Closest planet to the Sun; mean temp 167°C, day 4222.6 h." },
    { keys: ["venus"], title: "Venus", url: "https://science.nasa.gov/venus/", note: "Hottest planet due to greenhouse effect; mean temp 464°C." },
    { keys: ["earth", "climate"], title: "Earth", url: "https://science.nasa.gov/earth/", note: "Third planet from the Sun; mean temp 15°C, day 24.0 h." },
    { keys: ["mars", "perseverance", "curiosity"], title: "Mars", url: "https://science.nasa.gov/mars/", note: "Red Planet; mean temp -65°C, distance ~227.9 million km." },
    { keys: ["jupiter", "juno"], title: "Jupiter", url: "https://science.nasa.gov/jupiter/", note: "Largest planet and gas giant; day 9.9 h." },
    { keys: ["saturn", "titan", "cassini", "rings"], title: "Saturn", url: "https://science.nasa.gov/saturn/", note: "Gas giant with prominent rings; day 10.7 h." },
    { keys: ["uranus"], title: "Uranus", url: "https://science.nasa.gov/uranus/", note: "Ice giant rotating on its side; mean temp -195°C." },
    { keys: ["neptune", "triton"], title: "Neptune", url: "https://science.nasa.gov/neptune/", note: "Farthest planet; mean temp -200°C, day 16.1 h." },
    { keys: ["sun", "solar flare", "corona"], title: "The Sun", url: "https://science.nasa.gov/sun/", note: "G-type main-sequence star at the center of our system." },
    { keys: ["moon", "artemis", "lunar"], title: "The Moon", url: "https://science.nasa.gov/moon/", note: "Earth's natural satellite and focus of Artemis missions." },
    { keys: ["black hole", "event horizon"], title: "Black Holes", url: "https://science.nasa.gov/universe/black-holes/", note: "Regions where gravity prevents even light from escaping." },
    { keys: ["galaxy", "galaxies", "milky way"], title: "Galaxies", url: "https://science.nasa.gov/universe/galaxies/", note: "Gravitationally bound systems of stars, gas, and dark matter." },
    { keys: ["webb", "jwst", "hubble", "telescope"], title: "NASA Telescopes", url: "https://science.nasa.gov/missions/", note: "Space observatories studying exoplanets, galaxies, and cosmology." },
    { keys: ["exoplanet", "habitable"], title: "Exoplanets", url: "https://science.nasa.gov/exoplanets/", note: "Planets orbiting stars outside our Solar System." },
    { keys: ["asteroid", "comet", "meteor"], title: "Asteroids & Comets", url: "https://science.nasa.gov/solar-system/asteroids-comets-meteors/", note: "Small bodies preserving early Solar System material." },
    { keys: ["fact sheet", "day length", "rotation"], title: "NSSDCA Planetary Fact Sheet", url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/", note: "Official NASA reference table for orbital and physical metrics." }
];

// 15 quick questions for NASA Agent Router
const nasaQuickPrompts = [
    "What is Artemis II?",
    "James Webb black holes",
    "Europa ocean",
    "Venus temperature",
    "Asteroids and comets",
    "Planetary fact sheet",
    "Mars Perseverance rover",
    "Saturn rings & Titan",
    "Mercury day length",
    "Uranus axial tilt",
    "Neptune winds & Triton",
    "Solar flares & the Sun",
    "Milky Way galaxy",
    "Habitable exoplanets",
    "Earth climate monitoring"
];

const nasaChatBox = document.getElementById("nasa-chat-box");
const nasaQuickTopics = document.getElementById("nasa-quick-topics");
const nasaChatForm = document.getElementById("nasa-chat-form");
const nasaChatInput = document.getElementById("nasa-chat-input");

const stopWords = [
    "what", "is", "are", "the", "a", "an", "of", "in", "on", "to", "for",
    "how", "why", "where", "when", "who", "tell", "me", "about", "nasa",
    "что", "такое", "как", "почему", "расскажи", "про", "на", "в", "и", "или"
];

function extractQueryTopic(rawText) {
    const words = rawText
        .toLowerCase()
        .replace(/[^a-zа-я0-9\s-]/gi, " ")
        .split(/\s+/)
        .filter(function (w) {
            return w.length > 1 && stopWords.indexOf(w) === -1;
        });
    return words.length ? words.join(" ") : rawText.trim();
}

function resolveNasaAgent(rawText) {
    const lower = rawText.toLowerCase();
    const cleanedTopic = extractQueryTopic(rawText);
    const searchUrl = "https://science.nasa.gov/search/?q=" + encodeURIComponent(rawText);
    const mediaUrl = "https://www.nasa.gov/images/";

    let matched = null;
    for (let i = 0; i < nasaKnowledgeRoutes.length; i++) {
        const route = nasaKnowledgeRoutes[i];
        const hit = route.keys.some(function (k) {
            return lower.includes(k);
        });
        if (hit) {
            matched = route;
            break;
        }
    }

    return {
        topic: cleanedTopic,
        matched: matched,
        primaryUrl: matched ? matched.url : searchUrl,
        mediaUrl: mediaUrl
    };
}

async function sendToNasaAgent(queryText) {
    const clean = queryText.trim();
    if (!clean) return;

    const lower = clean.toLowerCase();
    nasaChatBox.innerHTML += "<div class='user-msg'>" + escapeHtml(clean) + "</div>";
    nasaChatBox.scrollTop = nasaChatBox.scrollHeight;

    if (lower.includes("apod") || lower.includes("photo of the day") || lower.includes("фото дня")) {
        nasaChatBox.innerHTML += "<div class='bot-msg'>Loading Astronomy Picture of the Day from api.nasa.gov...</div>";
        nasaChatBox.scrollTop = nasaChatBox.scrollHeight;
        try {
            const data = await fetchNasaApod();
            const imgHtml = data.media_type === "image"
                ? "<br><img src='" + escapeHtml(data.url) + "' alt='NASA APOD' style='max-width:100%; border-radius:8px; margin-top:8px;'>"
                : "<br><a href='" + escapeHtml(data.url) + "' target='_blank' rel='noopener noreferrer' class='nasa-answer-link'>Open Video of the Day ↗</a>";
            nasaChatBox.innerHTML +=
                "<div class='bot-msg'>" +
                "<strong>" + escapeHtml(data.title) + "</strong> (" + escapeHtml(data.date) + ")" +
                imgHtml +
                "<br><span style='font-size:12px; color:#c4c4d3;'>" + escapeHtml(data.explanation.slice(0, 220)) + "...</span>" +
                "</div>";
        } catch (err) {
            nasaChatBox.innerHTML += "<div class='bot-msg'>Could not load NASA API (" + escapeHtml(err.message) + "). Try again later or check your API key.</div>";
        }
        nasaChatBox.scrollTop = nasaChatBox.scrollHeight;
        return;
    }

    const plan = resolveNasaAgent(clean);
    const summaryText = plan.matched
        ? "Topic: <strong>" + escapeHtml(plan.matched.title) + "</strong>. " + escapeHtml(plan.matched.note)
        : "No fixed topic match in local router — using live NASA search for <strong>" + escapeHtml(plan.topic) + "</strong>.";

    nasaChatBox.innerHTML +=
        "<div class='bot-msg'>" +
        summaryText +
        "<div class='nasa-links'>" +
        "<a href='" + plan.primaryUrl + "' target='_blank' rel='noopener noreferrer' class='nasa-answer-link'>" +
        (plan.matched ? "Official NASA Page ↗" : "NASA Search Results ↗") + "</a>" +
        "<a href='" + plan.mediaUrl + "' target='_blank' rel='noopener noreferrer' class='nasa-answer-link'>NASA Images ↗</a>" +
        "</div></div>";
    nasaChatBox.scrollTop = nasaChatBox.scrollHeight;
}

for (let i = 0; i < nasaQuickPrompts.length; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "q-btn";
    btn.textContent = nasaQuickPrompts[i];
    btn.addEventListener("click", function () {
        sendToNasaAgent(nasaQuickPrompts[i]);
    });
    nasaQuickTopics.appendChild(btn);
}

nasaChatForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = nasaChatInput.value.trim();
    if (!text) return;
    sendToNasaAgent(text);
    nasaChatInput.value = "";
});