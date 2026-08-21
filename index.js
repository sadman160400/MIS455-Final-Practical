let allMeals = [];

function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex';
}

function hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none';
}

function connect() {
    var searchTerm = document.getElementById("searchBox").value;
    document.getElementById("searchBox").value = "";
    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            allMeals = data.meals;
            console.log("Meal Titles-");
            process(data);
        });
}

function process(data) {
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    if (!data.meals) {
        oldContent.innerHTML = `<p style="text-align:center; font-size:18px; color:#333; grid-column:1/-1;">No meals found. Try a different search term.</p>`;
        return;
    }

    for (let i = 0; i < 5 && i < allMeals.length; i++) {
        var meal = allMeals[i];
        console.log(`#${i}-${meal.strMeal}`);
    }
}