// Global variable to store heart interval
let heartInterval = null;

// Handle Yes button click
function handleYes() {
    // Hide question box
    document.getElementById('questionBox').style.display = 'none';
    
    // Show success box
    document.getElementById('successBox').classList.add('active');
    
    // Create floating hearts
    createFloatingHearts();
}

// Handle No button click
function handleNo() {
    // Hide question box
    document.getElementById('questionBox').style.display = 'none';
    
    // Show sad box
    document.getElementById('sadBox').classList.add('active');
    
    // Change background to sad theme
    document.body.classList.add('sad');
}

// Try Again - Go back to main question
function tryAgain() {
    // Hide success and sad boxes
    document.getElementById('successBox').classList.remove('active');
    document.getElementById('sadBox').classList.remove('active');
    
    // Show question box again
    document.getElementById('questionBox').style.display = 'block';
    
    // Remove sad theme
    document.body.classList.remove('sad');
    
    // Stop creating hearts
    if (heartInterval) {
        clearInterval(heartInterval);
        heartInterval = null;
    }
    
    // Remove all existing hearts
    const existingHearts = document.querySelectorAll('.heart');
    existingHearts.forEach(heart => heart.remove());
}

// Create floating hearts animation
function createFloatingHearts() {
    heartInterval = setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        heart.style.fontSize = (Math.random() * 2 + 1) + 'em';
        
        document.body.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 300);
}