let allMeals = [];

function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex';
}

function hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none';
}

document.getElementById("searchBox").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        connect();
    }
});

function connect() {
    var searchTerm = document.getElementById("searchBox").value.trim();
    
    if (!searchTerm) {
        alert("Please enter a meal name to search.");
        return;
    }

    document.getElementById("searchBox").value = "";
    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`;

    fetch(url)
        .then(res => res.json())
        .then(data => process(data))
        .catch(err => {
            console.error("Error fetching data:", err);
            alert("Failed to fetch meals. Please try again.");
        });
}

function process(data) {
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    if (!data.meals) {
        oldContent.innerHTML = `<p style="text-align:center; font-size:18px; color:#333; grid-column:1/-1;">No meals found. Try a different search term.</p>`;
        return;
    }

    allMeals = data.meals;
    console.log("Meal Titles-");

    for (let i = 0; i < 5 && i < allMeals.length; i++) {
        var meal = allMeals[i];
        var newDiv = document.createElement("div");
        newDiv.classList.add("card");

        console.log(`#${i}-${meal.strMeal}`);

        newDiv.innerHTML = `
            <h4>${meal.strMeal}</h4>
            <p class="meal-id">Meal ID: ${meal.idMeal}</p>
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="meal-instructions">
                <strong>Cooking Instructions:</strong><br><br>
                ${meal.strInstructions}
            </div>
            <button onclick="showModal('${meal.strMeal}', '${meal.strMealThumb}', \`${meal.strInstructions}\`, '${meal.idMeal}', '${meal.strArea || ''}', '${meal.strTags || ''}')">
                View Full Details
            </button>
        `;

        oldContent.appendChild(newDiv);
    }

    if (allMeals.length > 5) {
        var showMoreButton = document.createElement("button");
        showMoreButton.classList.add("show-more");
        showMoreButton.textContent = "SHOW ALL";
        showMoreButton.onclick = function () {
            showAllMeals();
            showMoreButton.remove();
        };

        var buttonContainer = document.createElement('div');
        buttonContainer.classList.add('show-more-container');
        buttonContainer.appendChild(showMoreButton);

        oldContent.appendChild(buttonContainer);
    }
}

function showAllMeals() {
    var oldContent = document.getElementById("displayArea");

    for (let i = 5; i < allMeals.length; i++) {
        var meal = allMeals[i];
        var newDiv = document.createElement("div");
        newDiv.classList.add("card");

        console.log(`#${i}-${meal.strMeal}`);

        newDiv.innerHTML = `
            <h4>${meal.strMeal}</h4>
            <p class="meal-id">Meal ID: ${meal.idMeal}</p>
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="meal-instructions">
                <strong>Cooking Instructions:</strong><br><br>
                ${meal.strInstructions}
            </div>
            <button onclick="showModal('${meal.strMeal}', '${meal.strMealThumb}', \`${meal.strInstructions}\`, '${meal.idMeal}', '${meal.strArea || ''}', '${meal.strTags || ''}')">
                View Full Details
            </button>
        `;

        oldContent.appendChild(newDiv);
    }
}

function showModal(title, image, instructions, idMeal, area, tags) {
    document.getElementById("modalMealTitle").innerText = title;
    document.getElementById("modalMealImage").src = image;
    document.getElementById("modalMealInstructions").innerText = instructions;
    document.getElementById("modalMealId").innerText = `Meal ID: ${idMeal}`;
    document.getElementById("modalMealArea").innerText = area ? `Area: ${area}` : '';
    document.getElementById("modalMealTags").innerText = tags ? `Tags: ${tags}` : '';
    document.getElementById("instructionModal").style.display = "block";
}

function closeModal() {
    document.getElementById("instructionModal").style.display = "none";
}


window.onclick = function(event) {
    var modal = document.getElementById("instructionModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}