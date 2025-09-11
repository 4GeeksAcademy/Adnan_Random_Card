window.onload = function () {
  const suits   = ["heart", "diamond", "spade", "club"];
  const symbols = { heart: "♥", diamond: "♦", spade: "♠", club: "♣" };
  const values  = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

  const cardEl       = document.getElementById("card");
  const valueEl      = document.getElementById("value");

  const topValEl     = document.getElementById("topVal");
  const topSuitEl    = document.getElementById("topSuit");

  const bottomValEl  = document.getElementById("bottomVal");
  const bottomSuitEl = document.getElementById("bottomSuit");

  const drawBtn      = document.getElementById("drawBtn");
  const widthInput   = document.getElementById("widthInput");
  const heightInput  = document.getElementById("heightInput");

  function setSuitClass(el, suit) {
    el.classList.remove("heart","diamond","spade","club");
    el.classList.add(suit);
  }

  function drawCard() {
    const suit = suits[Math.floor(Math.random() * suits.length)];
    const val  = values[Math.floor(Math.random() * values.length)];
    const sym  = symbols[suit];
    

    valueEl.textContent = val;
    setSuitClass(valueEl, suit);

    topValEl.textContent  = val;
    topSuitEl.textContent = sym;
    setSuitClass(topValEl, suit);
    setSuitClass(topSuitEl, suit);


    bottomValEl.textContent  = val;
    bottomSuitEl.textContent = sym;
    setSuitClass(bottomValEl, suit);
    setSuitClass(bottomSuitEl, suit);

   
  }

  function applySize() {
   
    const w = Math.max(80,  Math.min(+widthInput.value  || 160, 600));
    const h = Math.max(120, Math.min(+heightInput.value || 240, 800));

    cardEl.style.width  = `${w}px`;
    cardEl.style.height = `${h}px`;

    
    applyFontSizes();
  }

  function applyFontSizes() {
    
    const w = parseFloat(cardEl.style.width)  || 160;
    const h = parseFloat(cardEl.style.height) || 240;
    const scale = Math.min(w, h);
    const valueEl  = document.getElementById("value");


   
    let centerSize   = scale * 0.28;  
    const cornerVal  = scale * 0.14;  
    const cornerSuit = scale * 0.11;  

   
    if (valueEl.textContent === "10") centerSize *= 0.92;

    
    valueEl.style.fontSize      = `${centerSize}px`;
    topValEl.style.fontSize     = `${cornerVal}px`;
    bottomValEl.style.fontSize  = `${cornerVal}px`;
    topSuitEl.style.fontSize    = `${cornerSuit}px`;
    bottomSuitEl.style.fontSize = `${cornerSuit}px`;
  }

  
  drawBtn.addEventListener("click", drawCard);
  widthInput.addEventListener("input", applySize);
  heightInput.addEventListener("input", applySize);

  setInterval(drawCard, 10_000);

  
  applySize();
  drawCard();
};
