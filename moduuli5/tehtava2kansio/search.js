"use strict";

const searchForm = document.querySelector("#searchForm");
searchForm.addEventListener("submit", async function (evt) {
    evt.preventDefault();

    const code = document.querySelector("input[name=q]").value;
    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${code}`);
        const yleinenData = await response.json();
        const jsonData = yleinenData[0].show;
        console.log(jsonData);
    } catch(error) {
        console.log(error.message);
    }
});