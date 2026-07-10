const btnEl = document.getElementById("btn");
const jokeEl = document.getElementById("joke");

const apikey = "oENwETewznue0DtdXndLQEjxGDbaJkBWKB83wqfJ ";

const options = {
    method: "GET",
    headers: {
        "X-Api-key": apikey, 
       
    },
};

const apiURL = "https://api.api-ninjas.com/v1/dadjokes";


async function getjoke(){

    try {

    jokeEl.innerText = "Updating...";
    btnEl.disabled = true;
    btnEl.innerText = "Loading...";
    const response = await fetch(apiURL, options)
    const data = await response.json();

    btnEl.disabled = false;
     btnEl.innerText = "Tell me a joke";

    console.log(data[0]);
    jokeEl.innerText = data[0].joke;
    }
    catch (error) {
        console.error("Error fetching joke:", error);
        jokeEl.innerText = "Failed to fetch joke. No internet connection. Try again....!";
        jokeEl.style.color = "red";
        btnEl.innerText = "Tell me a joke";
        btnEl.disabled = false;

    }

}


btnEl.addEventListener("click", getjoke);