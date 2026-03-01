const recipes = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    ingredients: ["Pasta", "Eggs", "Cheese", "Bacon"],
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=300"
  },
  {
    id: 2,
    title: "Chicken Tacos",
    ingredients: ["Chicken", "Tortillas", "Salsa", "Cheese", "Lettuce"],
    image: "https://upload.wikimedia.org/wikipedia/commons/7/73/001_Tacos_de_carnitas%2C_carne_asada_y_al_pastor.jpg"
  },
  {
    id: 3,
    title: "Caesar Salad",
    ingredients: ["Romaine Lettuce", "Croutons", "Parmesan", "Caesar Dressing"],
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300"
  },
  // Edge Cases
  {
    id: 4,
    title: "",
    ingredients: ["Unknown Ingredient"],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300"
  },
  {
    id: 5,
    title: "No Ingredients Recipe",
    ingredients: [],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300"
  },
  {
    id: 6,
    title: "Broken Image Recipe",
    ingredients: ["Salt", "Pepper"],
    image: "https://broken-link.jpg"
  },
];

function RecipeGallery() {
  return (
    <div style={styles.gallery}>
      {recipes.map((recipe) => (
        <div key={recipe.id} style={styles.card}>
          <img
            src={recipe.image}
            alt={recipe.title || "No title"}
            style={styles.image}
            onError={(e) => e.target.src = "https://via.placeholder.com/300x200?text=No+Image"}
          />
          <div style={styles.cardBody}>
            <h2 style={styles.title}>
              {recipe.title || "No Title Provided"}
            </h2>
            <h3 style={styles.ingredientsTitle}>Ingredients:</h3>
            {recipe.ingredients.length > 0 ? (
              <ul style={styles.list}>
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} style={styles.listItem}>
                    {ingredient}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={styles.noIngredients}>No ingredients listed.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  gallery: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    width: '300px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  cardBody: {
    padding: '16px',
  },
  title: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#333',
  },
  ingredientsTitle: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '6px',
  },
  list: {
    paddingLeft: '20px',
    margin: '0',
  },
  listItem: {
    fontSize: '14px',
    color: '#444',
    marginBottom: '4px',
  },
  noIngredients: {
    fontSize: '14px',
    color: '#999',
    fontStyle: 'italic',
  },
};

export default RecipeGallery;