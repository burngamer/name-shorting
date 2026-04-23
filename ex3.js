// 1. Initializing an empty array to hold the names
let namesArray = [];

// 2. Grabbing DOM elements
const nameInput = document.getElementById('nameInput');
const addBtn = document.getElementById('addBtn');
const nameList = document.getElementById('nameList');

// 3. Defining the function to update the display
function updateDisplay() {
    // Clearing the current list content
    nameList.innerHTML = "";

    // Sorting the array in ascending order (A-Z)
    // localeCompare ensures correct alphabetical sorting (case-insensitive or special chars)
    namesArray.sort((a, b) => a.localeCompare(b));

    // Creating a new list item for each name and append it to the UL
    namesArray.forEach(name => {
        const li = document.createElement('li');
        li.textContent = name;
        nameList.appendChild(li);
    });
}

// 4. Setting up the event listener
addBtn.addEventListener('click', () => {
    const nameValue = nameInput.value.trim();

    if (nameValue !== "") {
        // Adding name to array
        namesArray.push(nameValue);
        
        // Refreshing the list on the page
        updateDisplay();
        
        // Clearing input and refocus
        nameInput.value = "";
        nameInput.focus();
    }
});


nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});