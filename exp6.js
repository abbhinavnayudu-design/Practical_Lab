
async function loadRestaurants() {

    const restaurantList = document.getElementById("restaurant-list");

    try {

        const response = await fetch("exp6.json");

        if (!response.ok) {
            throw new Error("Failed to load restaurant data");
        }

        const restaurants = await response.json();

        restaurantList.innerHTML = "";

        restaurants.forEach(restaurant => {

            const div = document.createElement("div");

            div.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p>Category: ${restaurant.category}</p>
                <p>Location: ${restaurant.location}</p>
                <hr>
            `;

            restaurantList.appendChild(div);

        });

    } catch (error) {

        restaurantList.innerHTML = "Error: " + error.message;

    }

}
