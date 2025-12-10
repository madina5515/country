const nav = document.querySelector('nav');
const themeBtn = document.getElementById('themeBtn');
const show = document.querySelector('.show');
const input = document.getElementById('input');
const searchBtn = document.getElementById('searchBtn');
const regionSelect = document.getElementById('region');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.classList.toggle('dark');
  nav.classList.toggle('dark');
  input.classList.toggle('dark');
  regionSelect.classList.toggle('dark');
  searchBtn.classList.toggle('dark');
  themeBtn.textContent = body.classList.contains('dark') ? "☀️ Light Mode" : "🌙 Dark Mode";
});
function fetchCountries(region){
  const url = region?`https://restcountries.com/v3.1/region/${region}`:`https://restcountries.com/v3.1/region/asia`;
    fetch(url)
      .then(a => a.json())
      .then(data => {
        countries = data;
        renderCountries(countries);
      });
}
function renderCountries(list){
  show.innerHTML="";
  list.forEach(data => {
    let box = document.createElement('div');
    box.className = 'box';
    box.innerHTML = `
     <a class = "countires_link" href = "expanded.html?country=${data.name.common}">
      <img src="${data.flags.png}" class="flag">
      <div class="card-body">
        <h2>${data.name.common}</h2>
        <p><strong>Population:</strong> ${data.population}</p>
        <p><strong>Region:</strong> ${data.region}</p>
        <p><strong>Capital:</strong> ${data.capital}</p>
      </div></a>`;
    show.appendChild(box);
  });
}
let countries = [];
input.addEventListener('input', (event) => {
    let inputValue = event.target.value.toLowerCase().trim();
    const filtered = countries.filter(country => country.name.common.toLowerCase().includes(inputValue));
    renderCountries(filtered);
});
regionSelect.addEventListener('change', () => {
  fetchCountries(regionSelect.value);
})
fetchCountries();







