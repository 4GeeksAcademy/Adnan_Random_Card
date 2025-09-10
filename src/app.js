window.onload = function generateCard() {
  const suits = ["heart", "diamond", "spade", "club"];
  const symbols = { heart: "♥", diamond: "♦", spade: "♠", club: "♣" };
  const values = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

  const suit = suits[Math.floor(Math.random() * suits.length)];
  const value = values[Math.floor(Math.random() * values.length)];
  const symbol = symbols[suit];

  const top = document.getElementById("top");
  const mid = document.getElementById("value");
  const bottom = document.getElementById("bottom");


  top.textContent = symbol;
  mid.textContent = value;
  bottom.textContent = symbol;


  top.className = "corner top " + suit;
  mid.className = "value " + suit;
  bottom.className = "corner bottom " + suit;
};
