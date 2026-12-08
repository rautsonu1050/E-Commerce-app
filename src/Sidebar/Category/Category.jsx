import Input from "../../components/Input";
import "./Category.css";

const Category = ({ handleChange, selectedCategory }) => {
  return (
    <div>
      <h2 className="sidebar-title">Category</h2>

      <div>
        <Input
          handleChange={handleChange}
          value=""
          title="All"
          name="category"
          checked={selectedCategory === ""}
        />
        <Input
          handleChange={handleChange}
          value="sneakers"
          title="Sneakers"
          name="category"
          checked={selectedCategory === "sneakers"}
        />
        <Input
          handleChange={handleChange}
          value="flats"
          title="Flats"
          name="category"
          checked={selectedCategory === "flats"}
        />
        <Input
          handleChange={handleChange}
          value="sandals"
          title="Sandals"
          name="category"
          checked={selectedCategory === "sandals"}
        />
        <Input
          handleChange={handleChange}
          value="heels"
          title="Heels"
          name="category"
          checked={selectedCategory === "heels"}
        />
      </div>
    </div>
  );
};

export default Category;