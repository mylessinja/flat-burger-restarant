// Step 1: Global Variables

let burgers = ['Hamburger', 'Cheeseburger'];
let featuredDrink = 'Strawberry Milkshake';


// Step 2: Function with Function Scope

function addBurger() {
    let newBurger = 'Flatburger';eval "$(ssh-agent -s)"
    burgers.push(newBurger);
}


// Step 3: Block Scope

if (true) {
    let anotherNewBurger = 'Maple Bacon Burger';
    burgers.push(anotherNewBurger);
}


// Function to change featured drink

function changeFeaturedDrink() {
    featuredDrink = 'The JavaShake';
}