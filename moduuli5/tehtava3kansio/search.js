const searchForm = document.querySelector("#searchForm");
searchForm.addEventListener("submit", async function (evt) {
    evt.preventDefault();

    const code = document.querySelector("input[name=q]").value;
    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${code}`);
        const responseData = await response.json();
        let jsonData = responseData[0].show
        console.log(jsonData);
        
        let div = document.getElementById('results');
        div.innerHTML = '';

        let nimi = document.createElement('h2');
        nimi.innerText = jsonData.name;

        let a = document.createElement('a');
        a.href = jsonData.url;
        a.innerText = "link"
        a.target ="_blank";


        let kuva = document.createElement('img');
        kuva.src = jsonData.image?.medium;
        kuva.alt = jsonData.name;
        

        let kuvaus = document.createElement('div');
        kuvaus.innerHTML = jsonData.summary;

        let article = document.createElement('article');
        article.appendChild(nimi);
        article.appendChild(a);
        article.appendChild(document.createElement('br'));
        article.appendChild(kuva);
        article.appendChild(kuvaus);
        div.appendChild(article);



    } catch(error) {
        console.log(error.message);
    }
});

