/* ==========================================================================
   Nanda Tsunami Landing Page / Blog - JavaScript (script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Atualização dinâmica do ano no rodapé
  const footerText = document.querySelector('footer p');
  if (footerText) {
    const currentYear = new Date().getFullYear();
    footerText.innerHTML = `Blog Fansite | NandaTsunami &copy; ${currentYear}`;
  }

  // 2. Animação de revelação dos cards ao rolar a página (Scroll Reveal)
  const cards = document.querySelectorAll('.card');

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(25px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealOnScroll.observe(card);
  });

  // 3. Efeito de iluminação interativa nos cards ao mover o cursor
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 210, 255, 0.08) 0%, #14181f 70%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '#14181f';
    });
  });

  // 4. Copiar link da página para compartilhamento (utilitário para os leitores)
  const headerBadge = document.querySelector('.badge');
  if (headerBadge) {
    headerBadge.style.cursor = 'pointer';
    headerBadge.title = 'Clique para copiar o link da matéria';
    
    headerBadge.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        const originalText = headerBadge.textContent;
        headerBadge.textContent = 'Link copiado! 🔗';
        headerBadge.style.backgroundColor = 'rgba(0, 210, 255, 0.4)';
        
        setTimeout(() => {
          headerBadge.textContent = originalText;
          headerBadge.style.backgroundColor = '';
        }, 2000);
      } catch (err) {
        console.error('Falha ao copiar o link:', err);
      }
    });
  }

});