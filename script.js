// --- Cover swipe/scroll logic ---
document.addEventListener('DOMContentLoaded', function() {
    const swipeIndicator = document.getElementById('swipeIndicator');
    const cover = document.getElementById('cover');
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    function revealMain() {
        window.scrollTo({top: cover.offsetHeight, behavior: 'smooth'});
        setTimeout(() => {
            if(header) header.style.display = '';
            if(nav) nav.style.display = '';
        }, 700);
    }
    if(swipeIndicator) {
        swipeIndicator.addEventListener('click', revealMain);
        // Touch swipe up
        let touchStartY = null;
        cover.addEventListener('touchstart', e => {
            touchStartY = e.touches[0].clientY;
        });
        cover.addEventListener('touchend', e => {
            if(touchStartY !== null) {
                let touchEndY = e.changedTouches[0].clientY;
                if(touchStartY - touchEndY > 60) { // swipe up
                    revealMain();
                }
            }
        });
    }
});

// Gestion du formulaire de contact
function submitGoogleForm(e) {
    e.preventDefault();
    document.getElementById('formMessage').textContent = 'Merci pour votre message ! Je vous répondrai rapidement.';
    document.getElementById('formMessage').style.color = '#e07a5f';
    confettiBurst();
    setTimeout(() => document.getElementById('contactForm').reset(), 800);
    return true;
}

// Initialiser EmailJS avec ta clé publique
(function() {
    emailjs.init("DChATG1InvR3MT4JB");
})();

// Capter l’événement du formulaire
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    emailjs.sendForm('service_o9b3mer', 'template_3gtp97p', this)
      .then(function() {
          document.getElementById('formMessage').innerText = "✅ Message envoyé avec succès !";
          document.getElementById('contactForm').reset();
      }, function(error) {
          document.getElementById('formMessage').innerText = "❌ Erreur lors de l’envoi : " + JSON.stringify(error);
      });
});


// Confetti burst function
function confettiBurst() {
    const colors = ['#f6bd60','#e07a5f','#b5ead7','#f7cad0','#ffe5d9'];
    for (let i = 0; i < 24; i++) {
        const conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.background = colors[Math.floor(Math.random()*colors.length)];
        conf.style.left = (50 + Math.random()*20 - 10) + '%';
        conf.style.top = '65%';
        conf.style.width = conf.style.height = (8 + Math.random()*10) + 'px';
        conf.style.opacity = 0.85;
        conf.style.borderRadius = '50%';
        conf.style.position = 'fixed';
        conf.style.zIndex = 9999;
        conf.style.pointerEvents = 'none';
        conf.style.transition = 'transform 1.2s cubic-bezier(.61,-0.3,.7,1.4), opacity 1.2s';
        document.body.appendChild(conf);
        setTimeout(() => {
            conf.style.transform = `translateY(-${90+Math.random()*40}px) translateX(${Math.random()*120-60}px) rotate(${Math.random()*360}deg)`;
            conf.style.opacity = 0;
        }, 20);
        setTimeout(() => conf.remove(), 1400);
    }
    
}

