const grid = document.querySelector(".grid");
const input = document.querySelector("input");
const light = document.querySelector(".light");
let favouritees = JSON.parse(localStorage.getItem("favData")) || [];

const CONFIG = {
  API_KEY: "def197fd36dd23cd1dae1280e65e2087",
  BASE_URL: "https://api.themoviedb.org/3",
  IMG_BASE: "https://image.tmdb.org/t/p/w500",
};

async function addNew() {
  const promise = await fetch(
    `${CONFIG.BASE_URL}/movie/popular?api_key=${CONFIG.API_KEY}`,
  );
  const data = await promise.json();

  localStorage.setItem("allData", JSON.stringify(data.results));

  grid.innerHTML = "";
  for (let i = 0; i < data.results.length; i++) {
    const movie = data.results[i];
    const div = document.createElement("div");
    div.innerHTML = `<div class="box">
          <img src="${CONFIG.IMG_BASE + movie.backdrop_path}" alt="" style="width:350px; height:300px"/>
          <h1 style="font-family: sans-serif; font-size: 23px; padding: 10px">
            ${movie.title}
          </h1>
          <button class="fav">Addtofav</button>
          <p style="margin-left:20px">rating:${movie.popularity}</p>
        </div>`;
    grid.appendChild(div);

    const btn = div.querySelector(".fav");
    btn.addEventListener("click", function () {
      btn.style.backgroundColor = "yellow";
      btn.innerText = "clicked";

      favouritees.push(movie);
      localStorage.setItem("favData", JSON.stringify(favouritees));
    });
  }
}

const favBtn = document.querySelector(".favBtn");
favBtn.addEventListener("click", function () {
  grid.innerHTML = "";

  const savedFavs = JSON.parse(localStorage.getItem("favData"));

  if (savedFavs) {
    for (let i = 0; i < savedFavs.length; i++) {
      const movie = savedFavs[i];
      const div = document.createElement("div");
      div.innerHTML = `<div class="box">
          <img src="${CONFIG.IMG_BASE + movie.backdrop_path}" alt="" style="width:350px; height:300px"/>
          <h1 style="font-family: sans-serif; font-size: 23px; padding: 10px">
            ${movie.title}
          </h1>
          <p style="margin-left:20px">rating:${movie.popularity}</p>
        </div>`;
      grid.appendChild(div);
    }
  }
});

addNew();

input.addEventListener("input", function () {
  grid.innerHTML = "";
  const allMovies = JSON.parse(localStorage.getItem("allData"));
  const value = input.value.toLowerCase();

  const filtered = allMovies.filter((item) =>
    item.title.toLowerCase().includes(value),
  );

  for (let i = 0; i < filtered.length; i++) {
    const div = document.createElement("div");
    div.innerHTML = `<div class="box" style="background-color: white; border-radius: 10px">
        <img src="${CONFIG.IMG_BASE + filtered[i].backdrop_path}" alt="" style="width:350px; height:300px"/>
        <h1 style="font-family: sans-serif; font-size: 23px; padding: 10px">
          ${filtered[i].title}
        </h1>
        <p style="margin-left:20px">rating:${filtered[i].popularity}</p>
      </div>`;
    grid.appendChild(div);
  }
});
