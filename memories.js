function go(current, next) {
    document.getElementById(current).classList.remove("active");
    document.getElementById(next).classList.add("active");
    window.scrollTo(0, 0);
  }
  
  function finish() {
    alert("End of Memories ❤️");
  }
  document.getElementById("game").onclick = () => {
    window.location.href = "game.html";
  };