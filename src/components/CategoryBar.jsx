
const categories = [
  "All",
  "Grocery",
  "Electronics",
  "Home",
  "Fashion"
];

function CategoryBar({ selectedCategory, setSelectedCategory }) {
  return (
    <nav className="category-bar">
      {categories.map((category) => (
        <button
          key={category}
          className={
            selectedCategory === category ? "active" : ""
          }
          onClick={() => setSelectedCategory(category)}
        >
          {category}
        </button>
      ))}
    </nav>
  );
}

export default CategoryBar;
