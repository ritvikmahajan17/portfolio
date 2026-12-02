// postcards, stamps and the ticket fade up 8px, once, as they scroll into view.
// Text never animates. Whatever is already on screen at load just appears.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");
  let first = true;
  const io = new IntersectionObserver(
    (entries) => {
      let i = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        if (first) e.target.classList.add("now");
        else e.target.style.animationDelay = i++ * 70 + "ms"; // a row arrives left to right
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
      first = false;
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}
