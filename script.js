// ===== Particles.js =====
particlesJS('particles-js', {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: '#00ffff' },
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: '#00ffff', opacity: 0.2, width: 1 },
    move: { enable: true, speed: 2, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
  },
  interactivity: {
    detect_on: 'canvas',
    events: { 
      onhover: { enable: true, mode: 'repulse' }, 
      onclick: { enable: true, mode: 'push' }, 
      resize: true 
    }
  },
  retina_detect: true
});

// ===== Custom Cursor =====
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.transform = `translate3d(${e.clientX-10}px, ${e.clientY-10}px, 0)`;
});

// ===== Hover Sound Effects =====
document.querySelectorAll('.skill, .project-card, a').forEach(el => {
  el.addEventListener('mouseover', () => {
    document.getElementById('hover-sfx').play();
  });
});

// ===== Smooth Scroll for Nav Buttons =====
function scrollToSection(sectionId){
  const section = document.querySelector(sectionId);
  if(section){
    section.scrollIntoView({ behavior: 'smooth' });
  }
}