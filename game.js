const cardsData = [
    { img: "mem1.jpg", text: "Guidance", pair: 1 },
    { img: "mem1.jpg", text: "Your words shaped my life.", pair: 1 },
  
    { img: "mem2.jpg", text: "Support", pair: 2 },
    { img: "mem2.jpg", text: "You stood by me when I was weak.", pair: 2 },
  
    { img: "mem3.jpg", text: "Anger", pair: 3 },
    { img: "mem3.jpg", text: "Now I understand… it was love.", pair: 3 }
  ];
  
  let first = null;
  let lock = false;
  let matched = 0;
  
  const board = document.getElementById("gameBoard");
  const winScreen = document.getElementById("winScreen");
  
  // Shuffle
  cardsData.sort(() => 0.5 - Math.random());
  
  cardsData.forEach(data => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.pair = data.pair;
  
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face front">❤️</div>
        <div class="card-face back">
          <img src="${data.img}">
          <p>${data.text}</p>
        </div>
      </div>
    `;
  
    card.addEventListener("click", () => flip(card));
    board.appendChild(card);
  });
  
  function flip(card) {
    if (lock || card.classList.contains("flipped")) return;
  
    card.classList.add("flipped");
  
    if (!first) {
      first = card;
    } else {
      if (first.dataset.pair === card.dataset.pair) {
        matched++;
        first = null;
  
        if (matched === 3) {
          setTimeout(() => winScreen.classList.remove("hidden"), 800);
        }
      } else {
        lock = true;
        setTimeout(() => {
          card.classList.remove("flipped");
          first.classList.remove("flipped");
          first = null;
          lock = false;
        }, 900);
      }
    }
  }
  