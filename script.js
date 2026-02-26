const toggleBtn = document.getElementById('toggleTheme');
const body = document.body;

// Carregar preferência salva (se houver)
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
}

// Carregar preferência salva (se houver)
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
  toggleBtn.textContent = "☀️"; // mostra sol no modo escuro
} else {
  toggleBtn.textContent = "🌙"; // mostra lua no modo claro
}


// Carregar preferência salva (se houver)
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
}

toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');

  // Salvar preferência no localStorage
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem('theme', 'light');
    toggleBtn.textContent = "🌙";
  }
});
(function () {
  const cursor = document.getElementById('customCursor');
  if (!cursor) return;

  // posição alvo do mouse
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  // posição atual (usada para suavizar)
  let currentX = mouseX;
  let currentY = mouseY;

  // velocidade da interpolação (0.1 = lento, 0.25 = mais rápido)
  const ease = 0.18;

  // atualiza posição alvo no evento mousemove
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // garante que o cursor esteja visível ao mover o mouse
    cursor.style.opacity = '1';
  });

  // animação suave usando requestAnimationFrame
  function rafLoop() {
    // lerp (interpolação linear)
    currentX += (mouseX - currentX) * ease;
    currentY += (mouseY - currentY) * ease;

    // aplicar transform sem causar layout
    cursor.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%) ${cursor.classList.contains('cursor--hover') ? 'scale(1.9)' : (cursor.classList.contains('cursor--active') ? 'scale(0.9)' : 'scale(1)')}`;

    requestAnimationFrame(rafLoop);
  }
  requestAnimationFrame(rafLoop);

  // Detecta elementos "interativos" para ampliar ao passar
  const interactiveSelector = 'a, button, input, textarea, select, label, [role="button"], [tabindex]:not([tabindex="-1"])';
  const interactives = Array.from(document.querySelectorAll(interactiveSelector));

  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('cursor--hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('cursor--hover'));

    // alguns elementos (ex: inputs) não devem "bloquear" foco com pointer-events
    el.addEventListener('mousedown', () => {
      cursor.classList.add('cursor--active');
    });
    el.addEventListener('mouseup', () => {
      cursor.classList.remove('cursor--active');
    });
  });

  // opcional: esconde cursor quando sai da janela
  window.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  window.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });

  // acessibilidade / teclado:
  // quando o usuário navega por teclado (tab), mostramos o foco normal do browser.
  // não interferimos nas teclas — apenas garantir que o cursor não fique no caminho.
  // manter pointer-events: none no cursor já evita problemas de clique.
})();