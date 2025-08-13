function createParticles() {
    const container = document.body;
    const particleCount = 60;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle absolute w-[3px] h-[3px] bg-orange-400/30 rounded-full';
      
      // Random positioning and animation
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.top = `${Math.random() * 100}vh`;
      particle.style.animation = `floatUp ${10 + Math.random() * 10}s linear ${Math.random() * 5}s infinite`;
      
      container.appendChild(particle);
    }
  }
  
  // Initialize on load
  window.addEventListener('DOMContentLoaded', createParticles);