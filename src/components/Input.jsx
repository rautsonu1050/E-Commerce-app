const Input = ({ handleChange, value, title, name, color, checked }) => {
  return (
    <label className="sidebar-label-container">
      <input
        onChange={handleChange}
        type="radio"
        value={value}
        name={name}
        checked={checked}
      />
      <span
        className="checkmark"
        style={color ? { backgroundColor: color } : undefined}
      ></span>
      {title}
    </label>
  );
};

export default Input;