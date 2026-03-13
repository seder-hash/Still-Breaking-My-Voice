const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealItems = document.querySelectorAll(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -6% 0px"
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

const videos = document.querySelectorAll("video[data-start]");
videos.forEach((video) => {
  const startTime = Number(video.dataset.start || 0);

  const setStartTime = () => {
    if (!Number.isNaN(startTime) && video.duration) {
      video.currentTime = Math.min(startTime, Math.max(0, video.duration - 0.25));
    }
  };

  if (video.readyState >= 1) {
    setStartTime();
  } else {
    video.addEventListener("loadedmetadata", setStartTime, { once: true });
  }

  video.play().catch(() => {
    video.controls = true;
  });
});

if (!prefersReducedMotion) {
  const cards = document.querySelectorAll(".tilt-card");

  cards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 8;
      const rotateX = (0.5 - py) * 8;

      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  });
}
