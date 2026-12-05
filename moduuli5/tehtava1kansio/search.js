async function searchData(){
    try {
        const response = await fetch(
            "https://api.tvmaze.com/search/shows?q=girls",
        );
        if (!response.ok) {
            throw new Error ("HTTP-virhe! Tilakoodi: " + response.status);
        }
        const data = await response.json();
        console.log("Haettu data:", data);
        return data;
    } catch (error) {
        console.error("Virhe datan haussa:", error);
    }
}

searchData();
console.log("data on haettu onnistuneesti");