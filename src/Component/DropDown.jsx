import { useState } from "react";

const Dropdown = ({ label, options, onSelect, defaultValue }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(defaultValue || label);

  const handleSelect = (option) => {
    setSelected(option);
    setOpen(false);
    onSelect(option);
  };

  return (
    <div className="relative inline-block w-48">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg flex justify-between items-center"
      >
        {selected}
        <span>▼</span>
      </button>

      {/* Menu */}
      {open && (
        <ul className="absolute left-0 mt-2 w-full bg-gray-700 shadow-lg rounded-lg overflow-hidden z-10">
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleSelect(option)}
              className="px-4 py-2 hover:bg-gray-400 cursor-pointer"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
