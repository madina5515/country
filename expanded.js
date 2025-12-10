const params = new URLSearchParams(window.location.search);//active
const countryName = params.get('country');//active
// console.log(countryName);// active
const body = document.body;//active
const show = document.getElementById('show');//active
const themeBtn = document.getElementById('themeBtn');//active
const backBtn = document.getElementById('back');//active
const vektor = document.getElementById('vector');
themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    themeBtn.classList.toggle('active');
    themeBtn.textContent = body.classList.contains('dark')
        ? '☀️ Light Mode'
        : '🌙 Dark Mode';
    backBtn.classList.toggle('dark');
    vektor.classList.toggle('dark');
});//function is active
function back() {
    window.location.href = 'index.html';
}//active
fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
    .then(res => res.json())
    .then(data => {
        const country = data[0];
        show.innerHTML = `
            <div class="flag">
                <img src="${country.flags.svg}" alt="flag">
            </div>
            <div class="info">
                <div class="details">
                    <div class="left">
                        <h2>${country.name.common}</h2>
                        <br/>
                        <p>Population: ${country.population}</p>
                        <p>Region: ${country.region}</p>
                        <p>Sub Region: ${country.subregion}</p>
                        <p>Capital: ${country.capital}</p>
                </div>
                <div class="right">
                        <p>Top Level Domain: ${country.tld}</p>
                        <p>Currencies: ${Object.keys(country.currencies)[0]}</p>
                        <p>Languages: ${Object.keys(country.languages)[0]}</p>
                </div>
                </div>
                <div class="borders">
                    <h3>Border Countries:</h3>
                    <div class="borders-btn"></div>
                </div>
            </div>
        `;
    });
function Append(){
    
}