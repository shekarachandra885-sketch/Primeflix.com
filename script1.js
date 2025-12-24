const search = document.getElementById("search");
const movies = document.querySelectorAll(".movie-card");

search.addEventListener("keyup", function () {
    let value = search.value.toLowerCase();
    movies.forEach(movie => {
        let title = movie.querySelector("h3").textContent.toLowerCase();
        movie.style.display = title.includes(value) ? "block" : "none";
    });
});