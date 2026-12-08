const Buttons = ({ onClickHandler, value, title, isActive }) => {
  return (
    <button
      onClick={onClickHandler}
      value={value}
      className={`btns ${isActive ? "active-btn" : ""}`}
    >
      {title}
    </button>
  );
};

export default Buttons;