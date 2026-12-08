import { AiOutlineShoppingCart } from "react-icons/ai";
import Category from "./Category/Category";
import Price from "./Price/Price";
import Colors from "./Colors/Colors";
import "./Sidebar.css";

const Sidebar = ({
  handleCategoryChange,
  handlePriceChange,
  handleColorChange,
  selectedCategory,
  selectedPrice,
  selectedColor,
}) => {
  return (
    <section className="sidebar">
      <div className="logo-container">
        <h1>
          <AiOutlineShoppingCart />
        </h1>
      </div>

      <Category
        handleChange={handleCategoryChange}
        selectedCategory={selectedCategory}
      />
      <Price
        handleChange={handlePriceChange}
        selectedPrice={selectedPrice}
      />
      <Colors
        handleChange={handleColorChange}
        selectedColor={selectedColor}
      />
    </section>
  );
};

export default Sidebar;