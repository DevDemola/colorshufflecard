import React, { useState } from "react";

const UseStateClassWork = () => {
  const [fruits, setFruits] = useState([
    { id: 0, color: "red" },
    { id: 1, color: "pink" },
    { id: 2, color: "yellow" },
    { id: 3, color: "green" },
    { id: 4, color: "blue" },
    { id: 5, color: "orange" },
    { id: 6, color: "purple" },
    { id: 7, color: "gray" },
    { id: 8, color: "black" },
    { id: 9, color: "lightgreen" },
  ]);

  const [toggle, setToggle] = useState(false);
  const [chosenFruit, setChosenFruit] = useState(null);

  const handleClickFruit = (fruit) => {
    setToggle(true);
    setChosenFruit(fruit);
  };

  const handleClose = () => {
    setToggle(false);
  };

  return (
    <div className="use-state-class-work">
      <header className="use-state-class-work-header">
        {fruits.map((item) => (
          <button onClick={() => handleClickFruit(item)} key={item.id}>
            {item.color}
          </button>
        ))}
      </header>

      {toggle && (
        <div className="Display_Fruit">
          <div className="Fruit_Card">
            <div
              className="Fruit_Image"
              style={{
                width: "150px",
                height: "150px",
                backgroundColor: chosenFruit?.color,
                borderRadius: "10px",
              }}
            ></div>
            <div className="Fruit_Right_Card">
              <h2>{chosenFruit?.color}</h2>
              <button onClick={handleClose} className="Close">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UseStateClassWork;
