const button = document.getElementById("catBtn");
const image = document.getElementById("catImg");

button.addEventListener("click", function() {
    fetch("https://api.thecatapi.com/v1/images/search")
    .then(response => response.json())
    .then(data => {
        const catUrl = data[0].url;
        image.src = catUrl;
    })
    .catch(error => console.error(error));
});