function scrollToProjects() {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  }


  // efeito digitação
  const text = ["Desenvolvedor Web", "Criador de Interfaces", "Apaixonado por Tecnologia"];
  let i = 0, j = 0, current = "", isDeleting = false;

  function type() {
    current = text[i];
    
    document.getElementById("typing").textContent = current.substring(0, j);

    if (!isDeleting && j < current.length) {
      j++;
      setTimeout(type, 80);
    } else if (isDeleting && j > 0) {
      j--;
      setTimeout(type, 40);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) i = (i + 1) % text.length;
      setTimeout(type, 1000);
    }
  }

  type();

  // fundo animado
  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2,
      speed: Math.random() * 1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#38bdf8";

    particles.forEach(p => {
      p.y += p.speed;
      if (p.y > canvas.height) p.y = 0;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    requestAnimationFrame(animate);
  }

  animate();