const countDownDate = new Date("August 2, 2026 12:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = countDownDate - now;
  
  if (distance < 0) {
    document.getElementById("countdown").innerHTML = "¡Ya es el gran día!";
    return;
  }
  
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  
  document.getElementById("countdown").innerHTML = `${days} días ${hours}h ${minutes}m ${seconds}s`;
}, 1000);

function celebrateAndOpenForm() {
  confetti({
    particleCount: 250,
    spread: 90,
    origin: { y: 0.6 }
  });
  
  setTimeout(() => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLScipkdUcjNdRERQ1Bn8xHjW3dDQLhinDYE_CzuYNjAAEAPBGA/viewform', '_blank');
  }, 600);
}