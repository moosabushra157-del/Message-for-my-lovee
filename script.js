let current = 0;
const slides = document.querySelectorAll(".slide");
const count = document.getElementById("count");
const song = document.getElementById("bgSong");

function update(){
  slides.forEach((s)=>s.classList.remove("active"));
  slides[current].classList.add("active");
  count.innerText = `${current+1} / ${slides.length}`;
}

function nextSlide(){
  if(current < slides.length-1){
    current++;
    update();
  }
}

function prevSlide(){
  if(current > 0){
    current--;
    update();
  }
}

function restart(){
  current = 0;
  update();
}

update();

/* Mobile song play restriction fix */
document.body.addEventListener("click", () => {
  song.play().catch(()=>{});
}, { once: true });

/* Swipe Support */
let startX = 0;
document.addEventListener("touchstart", (e)=>{
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e)=>{
  let endX = e.changedTouches[0].clientX;
  if(startX - endX > 50) nextSlide();
  if(endX - startX > 50) prevSlide();
});

/* Gift Surprise */
function showGift(){
  const giftText = document.getElementById("giftText");
  const lines = [
    "Tum meri sabse pretty feeling ho 😭❤️",
    "Main tumhe kabhi lose nahi karna chahta 🥺",
    "Tumhari smile = my peace 😌✨",
    "You are my forever ♾️💘",
    "Aaj se tumhari har sadness meri responsibility ❤️"
  ];
  giftText.innerText = lines[Math.floor(Math.random() * lines.length)];
}