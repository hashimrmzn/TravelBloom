const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const resultContainer = document.querySelector(".search-result-container");

// Mock data for demo
const destinations = {
  canada: {
    name: "Toronto, Canada",
    desc: "A diverse and cosmopolitan city. Toronto is known for its iconic CN Tower, cultural events, and diverse neighborhoods.",
    img: "images/canada.webp", 
    timezone: "America/Toronto"
  },
  beach: {
    name: "Bali, Indonesia",
    desc: "Tropical paradise famous for beaches, coral reefs, and vibrant nightlife.",
    img: "images/bali.webp",
    timezone: "Asia/Makassar"
  },
  temple: {
    name: "Angkor Wat, Cambodia",
    desc: "A stunning temple complex and a symbol of Cambodia’s spiritual heritage.",
    img: "images/temple.webp",
    timezone: "Asia/Phnom_Penh"
  }
};


// Handle search
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim().toLowerCase();
  resultContainer.innerHTML = "";

  if (!query) {
    alert("Please enter a destination or keyword!");
    return;
  }

  const match = Object.keys(destinations).find(key => query.includes(key));

  if (!match) {
    resultContainer.innerHTML = `<div class="no-result">No results found for "${query}".</div>`;
    return;
  }

  const place = destinations[match];
  const localTime = new Date().toLocaleTimeString("en-US", { timeZone: place.timezone });

  resultContainer.innerHTML = `
    <div class="result-card">
      <h3>Current Local Time (${place.timezone}): ${localTime}</h3>
      <div class="result-flex">
        <img src="${place.img}" alt="${place.name}">
        <div class="result-text">
          <h2>${place.name}</h2>
          <p>${place.desc}</p>
        </div>
      </div>
    </div>
  `;
});

// Clear button
clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  resultContainer.innerHTML = "";
});
