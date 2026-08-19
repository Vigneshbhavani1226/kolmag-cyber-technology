/**
 * KOLMAG CYBER TECHNOLOGIES — CORPORATE COMPANY PORTFOLIO
 * Brochure Canvas Animation & PDF Print Export Engine (2026 Edition)
 */

document.addEventListener('DOMContentLoaded', () => {
  initCoverNetworkCanvas();
  initPdfExportHandler();
});

/* ==========================================================================
   1. ABSTRACT COVER NETWORK CANVAS
   ========================================================================== */
function initCoverNetworkCanvas() {
  const canvas = document.getElementById('coverNetworkCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  function resize() {
    width = canvas.parentElement.clientWidth;
    height = 380;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }
  resize();
  window.addEventListener('resize', resize);

  // Abstract data points & digital connections
  const points = Array.from({ length: 32 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    radius: Math.random() * 2 + 1.5
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw points
    points.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Draw particle point
      ctx.save();
      ctx.fillStyle = i % 3 === 0 ? '#0D9488' : '#173C4F';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Connect nearby points
      for (let j = i + 1; j < points.length; j++) {
        const p2 = points[j];
        const dist = Math.hypot(p2.x - p.x, p2.y - p.y);
        if (dist < 120) {
          ctx.save();
          ctx.strokeStyle = i % 2 === 0 ? `rgba(23, 60, 79, ${0.25 - dist / 500})` : `rgba(13, 148, 136, ${0.25 - dist / 500})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
          ctx.restore();
        }
      }
    });

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   2. PDF EXPORT HANDLER
   ========================================================================== */
function initPdfExportHandler() {
  const downloadBtns = document.querySelectorAll('.trigger-pdf-download');
  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.print();
    });
  });
}
