document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a'); // Sélectionne tous les liens du menu

    // Fonction pour ouvrir/fermer le menu
    menuToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true' || false;
        this.setAttribute('aria-expanded', !isExpanded);
        navLinks.classList.toggle('active');
    });

    // Fonction pour fermer le menu quand un lien est cliqué (pour les mobiles)
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active'); // Retire la classe 'active'
            menuToggle.setAttribute('aria-expanded', 'false'); // Met à jour l'état du bouton
        });
    });
});
 
document.addEventListener('DOMContentLoaded', () => {
    const actionsGrid = document.querySelector('.actions-grid');
    const scrollIndicatorSpans = document.querySelectorAll('.scroll-indicator span');
  
    actionsGrid.addEventListener('scroll', () => {
      // Calcul de la position de défilement
      const scrollPosition = actionsGrid.scrollLeft;
      const totalWidth = actionsGrid.scrollWidth - actionsGrid.clientWidth;
      const progress = (scrollPosition / totalWidth) * (scrollIndicatorSpans.length - 1);
  
      // Met à jour la classe 'active' pour le point correspondant
      scrollIndicatorSpans.forEach((span, index) => {
        if (index === Math.round(progress)) {
          span.classList.add('active');
        } else {
          span.classList.remove('active');
        }
      });
    });
  });