const API_URL = "https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,region,population,timezones,languages,maps,borders";

const countryList = document.getElementById("country-list");
const searchInput = document.getElementById("search");
const regionFilter = document.getElementById("region-filter");
const countryDetails = document.getElementById("country-details");

let allCountries = [];

async function fetchCountries() {
  countryList.innerHTML = "Loading...";
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    allCountries = data;
    displayCountries(data);
  } catch (err) {
    countryList.innerHTML = "Error loading countries.";
  }
}
function displayCountries(countries) {
  countryList.innerHTML = "";
  countries.forEach((country) => {
    const card = document.createElement("div");
    card.className = "country-card";
    card.innerHTML = `
      <img src="${country.flags.svg}" alt="Flag of ${country.name.common}" />
      <h3>${country.name.common}</h3>
      <p><strong>Region:</strong> ${country.region}</p>
      <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
    `;
    card.addEventListener("click", () => showCountryDetails(country));
    countryList.appendChild(card);
  });
}
function showCountryDetails(country) {
  countryDetails.classList.remove("hidden");
  const languages = Object.values(country.languages || {}).join(", ");
  const currencies = Object.values(country.currencies || {})
    .map((c) => `${c.name} (${c.symbol})`)
    .join(", ");
  countryDetails.innerHTML = `
    <h2>${country.name.common}</h2>
    <p><strong>Capital:</strong> ${country.capital?.[0] || "N/A"}</p>
    <p><strong>Languages:</strong> ${languages}</p>
    <p><strong>Currencies:</strong> ${currencies}</p>
    <p><strong>Timezones:</strong> ${country.timezones.join(", ")}</p>
    <p><a href="${
      country.maps.googleMaps
    }" target="_blank">View on Google Maps</a></p>
    <button onclick="closeDetails()">Close</button>
  `;
}
function closeDetails() {
  countryDetails.classList.add("hidden");
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = allCountries.filter((c) =>
    c.name.common.toLowerCase().includes(query)
  );
  displayCountries(filtered);
});
regionFilter.addEventListener("change", () => {
  const region = regionFilter.value;
  const filtered =
    region === "all"
      ? allCountries
      : allCountries.filter((c) => c.region === region);
  displayCountries(filtered);
});

fetchCountries();

card.innerHTML = `
  <img class="flag" src="${country.flags.svg}" alt="Flag of ${country.name.common}" />
  <h3>${country.name.common}</h3>
  <p><strong>Region:</strong> ${country.region}</p>
  <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
`;
