import lottie from "lottie-web";

function mountLottie(container: HTMLElement) {
  if (container.dataset.lottieLoaded === "true") return;
  const path = container.dataset.lottieSrc;
  if (!path) return;

  container.dataset.lottieLoaded = "true";
  lottie.loadAnimation({
    container,
    renderer: "svg",
    loop: true,
    autoplay: true,
    path,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  });
}

function initLottiePlayers() {
  const containers = document.querySelectorAll<HTMLElement>("[data-lottie-src]");
  if (containers.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    containers.forEach(mountLottie);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        mountLottie(target);
        observer.unobserve(target);
      }
    },
    { rootMargin: "200px" }
  );

  containers.forEach((el) => observer.observe(el));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLottiePlayers);
} else {
  initLottiePlayers();
}
