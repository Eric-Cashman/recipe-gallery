# Recipe Gallery

A React application that displays a gallery of recipes
using list rendering with the map() function, built with Vite.

# Author

Eric Cashman
AD311

## How to Run

1. Clone the repository:
   git clone https://github.com/Eric-Cashman/recipe-gallery.git

2. Navigate into the project folder:
   cd recipe-gallery

3. Install dependencies:
   npm install

4. Start the app:
   npm run dev

5. Open your browser at:
   http://localhost:5173

## How It Works

The RecipeGallery component uses the map() function to
iterate over a recipes array and render a card for each recipe
showing the title, image, and list of ingredients.

## Test Cases

### Normal Cases
1. Spaghetti Carbonara - displays title, image, ingredients
2. Chicken Tacos - displays title, image, ingredients
3. Caesar Salad - displays title, image, ingredients

### Edge Cases
1. Empty title - displays "No Title Provided"
2. Empty ingredients array - displays "No ingredients listed"
3. Broken image URL - displays placeholder image
