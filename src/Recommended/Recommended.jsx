import Buttons from "../components/Buttons";
import "./Recommended.css";

const Recommended = ({ handleClick, selectedBrand }) => {
  return (
    <div>
      <h2 className="recommended-title">Recommended</h2>
      <div className="recommended-flex">
        <Buttons
          onClickHandler={handleClick}
          value=""
          title="All Products"
          isActive={selectedBrand === ""}
        />
        <Buttons
          onClickHandler={handleClick}
          value="Nike"
          title="Nike"
          isActive={selectedBrand === "Nike"}
        />
        <Buttons
          onClickHandler={handleClick}
          value="Adidas"
          title="Adidas"
          isActive={selectedBrand === "Adidas"}
        />
        <Buttons
          onClickHandler={handleClick}
          value="Puma"
          title="Puma"
          isActive={selectedBrand === "Puma"}
        />
        <Buttons
          onClickHandler={handleClick}
          value="Vans"
          title="Vans"
          isActive={selectedBrand === "Vans"}
        />
      </div>
    </div>
  );
};

export default Recommended;