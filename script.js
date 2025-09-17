const textBox = document.getElementById('textBox');
const charCount = document.getElementById('charCount');

textBox.addEventListener('input', () => {
    const currentLength = textBox.value.length;
    charCount.textContent = currentLength;

    // Trigger animation for character count change
    charCount.style.animation = 'none';
    void charCount.offsetWidth; // Trigger reflow
    charCount.style.animation = 'charCountChange 0.5s ease-out';
});

// Futuristic background particles
const createParticle = () => {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    document.body.appendChild(particle);

    const size = Math.random() * 10 + 5; // Size between 5 and 15px
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    const startX = Math.random() * window.innerWidth;
    particle.style.left = `${startX}px`;
    particle.style.top = `${window.innerHeight}px`; // Start from bottom

    const animationDuration = Math.random() * 10 + 10; // 10 to 20 seconds
    const animationDelay = Math.random() * 5; // 0 to 5 seconds delay

    particle.style.animation = `floatAndFade ${animationDuration}s infinite ease-in-out ${animationDelay}s`;

    // Remove particle after one animation cycle to prevent accumulation
    particle.addEventListener('animationiteration', () => {
        particle.remove();
        createParticle(); // Create a new one to maintain density
    });
};

// Create a certain number of particles initially
for (let i = 0; i < 30; i++) {
    createParticle();
}
