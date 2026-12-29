/**
 * Plays the greeting once per browser tab, then lifts it away.
 *
 * Runs two ways: inlined into the HTML, so it starts before the page paints,
 * and from Welcome's effect when someone arrives through an in-site link.
 * Inlining means it must stay self-contained: no imports, no outer variables.
 */
export function runWelcome(duration: number) {
  const root = document.documentElement;
  if (root.dataset.welcome) return;

  let seen = false;
  try {
    seen = sessionStorage.getItem("portfolio-welcome") === "1";
    sessionStorage.setItem("portfolio-welcome", "1");
  } catch {
    // Storage blocked: greet anyway.
  }
  if (seen || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.dataset.welcome = "done";
    return;
  }

  root.dataset.welcome = "play";
  const skips = ["wheel", "touchmove", "pointerdown", "keydown"];
  const leave = () => {
    if (root.dataset.welcome !== "play") return;
    root.dataset.welcome = "leave";
    skips.forEach((name) => removeEventListener(name, leave));
    setTimeout(() => { root.dataset.welcome = "done"; }, 900);
  };
  skips.forEach((name) => addEventListener(name, leave, { passive: true }));
  setTimeout(leave, duration);
}
