let previousData = '';
let lastRendered = [];
let originalData = [];

async function fetchData() {
  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycbz4jDRYxMoXa0ZwvCb5LJ-C_uaGo8Nk7uqE3Fvdm0i80XEfdMt4tS74qfe8aPqAA6nhAg/exec', {
      cache: 'no-store'
    });
    const data = await response.json();
    const dataString = JSON.stringify(data);

    if (dataString !== previousData) {
      previousData = dataString;
      originalData = data;
      renderTable(originalData);
    }

    document.getElementById("loading").style.display = "none";
  } catch (error) {
    console.error("Fetch error:", error);
    document.getElementById("loading").textContent = "Gagal memuat data.";
  }
}

function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

function renderTable(data) {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const thead = document.querySelector("#dataTable thead");
  const tbody = document.querySelector("#dataTable tbody");
  thead.innerHTML = "";
  tbody.innerHTML = "";

  data.forEach((row, index) => {
    const rowText = row.join(" ").toLowerCase();
    if (index === 0 || rowText.includes(search)) {
      const tr = document.createElement("tr");

      let isNew = index !== 0 && !lastRendered.includes(JSON.stringify(row));
      if (isNew) tr.classList.add("new-entry");

      row.forEach(cell => {
        const el = document.createElement(index === 0 ? "th" : "td");
        el.innerHTML = index === 0 ? cell : highlightMatch(cell, search);
        tr.appendChild(el);
      });

      if (index === 0) {
        thead.appendChild(tr);
      } else {
        tbody.appendChild(tr);
        if (isNew) lastRendered.push(JSON.stringify(row));
      }
    }
  });
}

document.getElementById("searchInput").addEventListener("input", () => {
  renderTable(originalData);
});

fetchData();
setInterval(fetchData, 5000);
