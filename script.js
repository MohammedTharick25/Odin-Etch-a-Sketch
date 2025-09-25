const container = document.querySelector(".container");

function createGrid(size) {
  container.innerHTML = "";
  const squareSize = 960 / size;
  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${squareSize}px`;

    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = "black";
    });
    container.appendChild(square);
  }
}

createGrid(16);

const squares = document.querySelectorAll(".square");
squares.forEach((square) => {
  square.addEventListener("mouseover", () => {
    square.style.backgroundColor = "black";
  });
});

const resizeBtn = document.querySelector(".resize-btn");
resizeBtn.addEventListener("click", () => {
  let num = prompt("Enter the number of squares per side (max 100):");
  if (num !== null) {
    num = Math.min(Math.max(parseInt(num), 1), 100); // Ensure num is between 1 and 100
    createGrid(num);
  }
});
const resetBtn = document.querySelector(".reset-btn");
resetBtn.addEventListener("click", () => {
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.style.backgroundColor = "lightgrey";
  });
});

const greyBtn = document.querySelector(".grey-btn");
greyBtn.addEventListener("click", () => {
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = "grey";
    });
  });
});
const rainbowBtn = document.querySelector(".rainbow-btn");
rainbowBtn.addEventListener("click", () => {
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.addEventListener("mouseover", () => {
      const randomColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
      square.style.backgroundColor = randomColor;
    });
  });
});
