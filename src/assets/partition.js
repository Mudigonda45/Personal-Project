(() => {
  window.initPortfolioParticles = (canvas) => {
    const context = canvas.getContext('2d');
    const host = canvas.parentElement;
    if (!context || !host) return () => {};

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -1000, y: -1000 };
    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let particles = [];

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(94, Math.max(34, Math.round((width * height) / 14500)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: Math.random() * 1.5 + 1
      }));
      draw();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        }

        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 145) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(pointer.x, pointer.y);
          context.strokeStyle = `rgba(155, 230, 210, ${(1 - distance / 145) * 0.28})`;
          context.lineWidth = 1;
          context.stroke();
        }

        for (let otherIndex = 0; otherIndex < index; otherIndex += 1) {
          const other = particles[otherIndex];
          const separation = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (separation < 118) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(180, 218, 235, ${(1 - separation / 118) * 0.18})`;
            context.lineWidth = 0.8;
            context.stroke();
          }
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = 'rgba(190, 244, 226, 0.72)';
        context.fill();
      }
    };

    const animate = () => {
      draw();
      if (!reducedMotion) frame = window.requestAnimationFrame(animate);
    };
    const trackPointer = (event) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      if (reducedMotion) draw();
    };
    const clearPointer = () => {
      pointer.x = -1000;
      pointer.y = -1000;
      if (reducedMotion) draw();
    };

    resize();
    if (!reducedMotion) frame = window.requestAnimationFrame(animate);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    observer?.observe(host);
    if (!observer) window.addEventListener('resize', resize);
    host.addEventListener('pointermove', trackPointer, { passive: true });
    host.addEventListener('pointerleave', clearPointer, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      if (!observer) window.removeEventListener('resize', resize);
      host.removeEventListener('pointermove', trackPointer);
      host.removeEventListener('pointerleave', clearPointer);
    };
  };
})();
