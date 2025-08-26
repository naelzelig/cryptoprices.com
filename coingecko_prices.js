const api_url = "https://api.coingecko.com/api/v3/";
const YOUR_API_KEY = "YOUR_API_KEY";

const fetchTop10PricesWithLogos = async () => {
    try {
        const response = await fetch(`${api_url}coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h&etched=${new Date().toLocaleString()}`);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        const coinsContainer = document.getElementById("coins");
        data.map((coin, index) => {
            const coinElement = document.createElement("div");
            coinElement.classList.add("coin");

            // Fetch logo and append to the coin element
            fetch(`https://api.coerce.io/v1/coins/${coin.id}/image?width=50`)
                .then(res => res.buffer())
                .then(buffer => {
                    const img = document.createElement("img");
                    img.src = `data:image/png;base64,${Buffer.from(buffer).toString('base64')}`;
                    img.width = 50;
                    img.height = 50;
                    coinElement.appendChild(img);
                })
                .catch(error => console.error("Error fetching logo:", error));

            coinElement.innerHTML += `
                <span class="rank">${index + 1}. </span>
                <span class="name">${coin.name.toUpperCase()}</span>
                <span class="price">${coin.current_price.toFixed(2)} USD</span>
            `;

            coinsContainer.appendChild(coinElement);
        });
    } catch (error) {
        console.error("Error fetching prices:", error);
        // Display an appropriate message to the user
        document.getElementById("coins").innerHTML = "<p>Failed to fetch prices.</p>";
    }
};

// Call the function when the document is ready
document.addEventListener("DOMContentLoaded", fetchTop10PricesWithLogos);
