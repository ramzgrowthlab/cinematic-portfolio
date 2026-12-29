"use client";

import { useEffect } from "react";
import { createCar, createPlane } from "@/components/motion/vehicles";
import { STOPS } from "@/content/map";
import { site } from "@/content/site";

/**
 * Pinned scenes only run where they fit. globals.css uses this exact query to
 * reserve the scroll distance, so layout never depends on JavaScript arriving.
 */
const CINEMATIC = "(min-width: 1100px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)";
const MOTION = "(prefers-reduced-motion: no-preference)";

/* Letters with a straight stem to fly through, and where the stem sits (0 = left edge, 1 = right edge). */
const STEMS: Record<string, number> = { I: 0.5, T: 0.5, M: 0.17, N: 0.19, H: 0.19, B: 0.2, D: 0.2, E: 0.22, F: 0.22, K: 0.19, L: 0.22, P: 0.2, R: 0.2 };

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!window.matchMedia(MOTION).matches) return;

    let disposed = false;
    let cleanup = () => {};

    const setup = async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"), import("gsap"), import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ duration: 1, smoothWheel: true, wheelMultiplier: 0.94, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const mm = gsap.matchMedia();
      const one = <T extends Element>(selector: string) => document.querySelector<T>(selector);
      const all = <T extends Element>(selector: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(selector));

      /* ---- Everywhere motion is allowed ---- */
      mm.add(MOTION, () => {
        all<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.from(element, { opacity: 0, y: 48, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
        });

        all<HTMLElement>("[data-ai-row]").forEach((row) => {
          ScrollTrigger.create({ trigger: row, start: "top 55%", end: "bottom 55%", toggleClass: "is-active" });
        });

        ScrollTrigger.create({ trigger: "[data-ai-gate]", start: "top 85%", end: "bottom top", toggleClass: "is-running" });

        ScrollTrigger.create({ trigger: "[data-recs]", start: "top 70%", once: true, toggleClass: "is-live" });

        gsap.from("[data-cert]", {
          opacity: 0, y: 60, rotation: (index) => (index % 2 ? 5 : -5), stagger: 0.06, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: ".certs", start: "top 82%", once: true },
        });

        gsap.from("[data-contact-avatar]", {
          yPercent: 28, rotation: 6, ease: "none",
          scrollTrigger: { trigger: ".contact", start: "top 90%", end: "top 20%", scrub: 0.5 },
        });

        // The marquee runs on its own and leans into the scroll speed.
        const marquee = gsap.to("[data-marquee]", { xPercent: -50, duration: 34, ease: "none", repeat: -1, paused: true });
        const settle = gsap.quickTo(marquee, "timeScale", { duration: 0.6, ease: "power2.out" });
        ScrollTrigger.create({
          trigger: ".tool-marquee", start: "top bottom", end: "bottom top",
          onToggle: (self) => (self.isActive ? marquee.play() : marquee.pause()),
          onUpdate: (self) => settle(1 + Math.min(5, Math.abs(self.getVelocity()) / 500)),
        });
      });

      /* ---- Mouse: magnetic buttons and hero depth ---- */
      mm.add(`${MOTION} and (hover: hover) and (pointer: fine)`, () => {
        const undo: (() => void)[] = [];
        all<HTMLElement>("[data-magnetic]").forEach((button) => {
          const x = gsap.quickTo(button, "x", { duration: 0.5, ease: "power3.out" });
          const y = gsap.quickTo(button, "y", { duration: 0.5, ease: "power3.out" });
          const move = (event: PointerEvent) => {
            const box = button.getBoundingClientRect();
            x((event.clientX - box.left - box.width / 2) * 0.22);
            y((event.clientY - box.top - box.height / 2) * 0.3);
          };
          const leave = () => { x(0); y(0); };
          button.addEventListener("pointermove", move);
          button.addEventListener("pointerleave", leave);
          undo.push(() => { button.removeEventListener("pointermove", move); button.removeEventListener("pointerleave", leave); });
        });

        const stage = one<HTMLElement>("[data-hero-stage]");
        if (stage) {
          const portraitX = gsap.quickTo("[data-hero-parallax]", "x", { duration: 0.9, ease: "power3.out" });
          const lettersX = gsap.quickTo("[data-hero-letters]", "x", { duration: 1.2, ease: "power3.out" });
          const move = (event: PointerEvent) => {
            const offset = event.clientX / window.innerWidth - 0.5;
            portraitX(offset * 26);
            lettersX(offset * -34);
          };
          stage.addEventListener("pointermove", move);
          undo.push(() => stage.removeEventListener("pointermove", move));
        }
        return () => undo.forEach((run) => run());
      });

      /* ---- Career: phones and small windows get the card list with a side lane ---- */
      mm.add(`${MOTION} and (max-width: 1099px), ${MOTION} and (max-height: 659px)`, () => {
        const list = one<HTMLElement>("[data-career-cards]");
        const small = one<HTMLElement>("[data-career-lane-vehicle]");
        if (list && small) {
          gsap.to(small, {
            y: () => list.clientHeight - small.offsetHeight, ease: "none",
            scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.4, invalidateOnRefresh: true },
          });
        }
      });

      /* ---- Large screens: the four pinned scenes ---- */
      mm.add(CINEMATIC, () => {
        /* 1. Hero: through the stem of a letter, while the header folds into the side rail. */
        const stage = one<HTMLElement>("[data-hero-stage]");
        const word = one<HTMLElement>("[data-hero-word]");
        const letters = all<HTMLElement>("[data-hero-letter]");
        const middle = (letters.length - 1) / 2;
        const stem = letters
          .filter((letter) => STEMS[letter.dataset.heroLetter ?? ""])
          .sort((a, b) => Math.abs(letters.indexOf(a) - middle) - Math.abs(letters.indexOf(b) - middle))[0] ?? letters[0];
        const rail = one<HTMLElement>("[data-side-rail]");
        if (stage && word && stem && rail) {
          const box = stage.getBoundingClientRect();
          const aim = () => {
            // Layout offsets, not getBoundingClientRect: the scale must not feed back into its own origin.
            const x = stem.offsetLeft + stem.offsetWidth * (STEMS[stem.dataset.heroLetter ?? ""] ?? 0.5);
            return `${x}px ${word.offsetHeight * 0.5}px`;
          };
          const panels = all<HTMLElement>("[data-rail-panel]");
          const scene = gsap.timeline({
            defaults: { ease: "power1.inOut" },
            scrollTrigger: { trigger: "#hero", start: "top top", end: () => `+=${window.innerHeight * 0.84}`, scrub: 0.35, invalidateOnRefresh: true },
          });

          gsap.set(rail, { opacity: 0 });
          const morph = (source: HTMLElement | null, target: HTMLElement | null, start: number, duration: number, stretch: boolean) => {
            if (!source || !target) return;
            const from = source.getBoundingClientRect();
            const to = target.getBoundingClientRect();
            const scaleY = to.height / Math.max(from.height, 1);
            scene.to(source, {
              x: to.left - (from.left - box.left),
              y: to.top - (from.top - box.top),
              scaleX: stretch ? to.width / Math.max(from.width, 1) : Math.min(1, scaleY),
              scaleY: stretch ? scaleY : Math.min(1, scaleY),
              transformOrigin: "top left",
              duration,
            }, start);
          };
          morph(one("[data-hero-brand]"), one("[data-rail-brand]"), 0.02, 0.5, true);
          morph(one("[data-hero-cta]"), one("[data-rail-cta]"), 0.08, 0.46, true);
          all<HTMLElement>("[data-hero-stat]").forEach((stat) => morph(stat, one(`[data-rail-stat='${stat.dataset.heroStat}']`), 0.05, 0.48, true));
          // The GitHub card folds down to its icon and tucks in behind the one in the rail.
          const github = one<HTMLElement>("[data-hero-github]");
          const railGithub = one<HTMLElement>("[data-rail-github]");
          if (github && railGithub) {
            const from = github.getBoundingClientRect();
            const to = railGithub.getBoundingClientRect();
            scene
              .fromTo(github, { clipPath: "inset(0px 0px 0px 0px round 12px)" }, { clipPath: `inset(0px ${from.width - from.height}px 0px 0px round 6px)`, duration: 0.3 }, 0.05)
              .to(github, { x: to.left - (from.left - box.left), y: to.top - (from.top - box.top), scale: to.height / from.height, transformOrigin: "top left", duration: 0.48 }, 0.05);
          }
          all<HTMLElement>("[data-hero-nav-item]").forEach((item, index) => morph(item, one(`[data-rail-nav-item='${item.dataset.heroNavItem}']`), 0.04 + index * 0.012, 0.44, false));

          scene
            .to(word, { scale: 52, transformOrigin: aim, duration: 0.74, ease: "power3.in" }, 0.1)
            .to("[data-hero-deep]", { opacity: 1, duration: 0.3, ease: "none" }, 0.3)
            .to("[data-hero-portrait]", { yPercent: 34, scale: 0.94, opacity: 0, duration: 0.5, ease: "power1.in" }, 0.04)
            .to("[data-hero-title] > *:not(.hero-actions), [data-hero-cv]", { x: -120, opacity: 0, duration: 0.3, ease: "power1.in" }, 0)
            .to("[data-hero-flood]", { opacity: 1, duration: 0.1, ease: "none" }, 0.66)
            .to(rail, { opacity: 1, duration: 0.12 }, 0.52)
            .from(panels, { y: 14, duration: 0.16, stagger: 0.02 }, 0.52)
            .to("[data-hero-brand], [data-hero-stat], [data-hero-github], [data-hero-nav-item], [data-hero-cta]", { opacity: 0, duration: 0.08 }, 0.56)
            .fromTo("[data-work-intro] > *", { opacity: 0 }, { opacity: 1, duration: 0.08, stagger: 0.07, ease: "none" }, 0.54);
          // The work heading rises over the zoom, so it needs the stage to show through until it lands.
          gsap.set(".work", { backgroundColor: "transparent" });
        }

        /* 2. Case studies: each demo plays while its panel is pinned, then the next panel covers it. */
        const slots = all<HTMLElement>("[data-case-slot]");
        slots.forEach((slot, index) => {
          const scene = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: { trigger: slot, start: "top 45%", end: () => `top+=${window.innerHeight * 0.24} top`, scrub: 0.5, invalidateOnRefresh: true },
          });
          scene.from(slot.querySelector(".case-panel__frame"), { y: 90, rotation: index % 2 ? 2.5 : -2.5, duration: 0.6 }, 0);

          const kind = slot.dataset.caseSlot;
          if (kind === "journey") {
            scene
              .from(slot.querySelector(".cv-journey__line"), { scaleX: 0, duration: 0.8, ease: "none" }, 0.2)
              .from(all(".cv-journey li", slot), { opacity: 0, y: 22, scale: 0.7, stagger: 0.16, duration: 0.22 }, 0.2)
              .from(all(".cv-model__bar", slot), { scaleX: 0, transformOrigin: "left", stagger: 0.12, duration: 0.4 }, 0.8);
          } else if (kind === "matrix") {
            scene
              .from(all(".cv-cell", slot), { opacity: 0, rotationX: -90, scale: 0.7, stagger: 0.06, duration: 0.24 }, 0.2)
              .from(slot.querySelector(".cv-matrix__foot b"), { opacity: 0, x: 40, duration: 0.3 }, 1.02);
          } else if (kind === "ranking") {
            scene
              .from(slot.querySelector(".cv-agent__input"), { opacity: 0, x: -30, duration: 0.24 }, 0.15)
              .from(all(".cv-agent__list li", slot), { opacity: 0, y: 34, stagger: 0.14, duration: 0.3 }, 0.36)
              .from(all(".cv-agent__score i", slot), { scaleX: 0, transformOrigin: "left", stagger: 0.14, duration: 0.36 }, 0.5);
          } else {
            scene.from(slot.querySelector("img"), { scale: 1.32, transformOrigin: "50% 0%", duration: 1.1, ease: "power1.out" }, 0.1);
          }

          const next = slots[index + 1];
          if (next) {
            gsap.to(slot.querySelector("[data-case-inner]"), {
              scale: 0.93, opacity: 0.35, ease: "none",
              scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
            });
          }
        });

        /* 3. Career map: the scroll moves the plane or the car. */
        const track = one<HTMLElement>("[data-career-track]");
        const route = one<SVGPathElement>("[data-career-route]");
        const element = one<HTMLElement>("[data-journey-vehicle]");
        const map = one<HTMLElement>(".career-map");
        const cards = all<HTMLElement>("[data-career-card]");
        const stops = all<HTMLElement>("[data-career-stop]");
        const finish = one<HTMLElement>("[data-career-finish]");
        if (track && route && element && map && finish && STOPS.length > 1) {
          const last = STOPS.length - 1;
          const length = route.getTotalLength();
          // Where along the path does each stop sit?
          const samples = Array.from({ length: 601 }, (_, i) => route.getPointAtLength((length * i) / 600));
          let from = 0;
          const stopAt = STOPS.map(([x, y]) => {
            let best = from;
            for (let i = from; i < samples.length; i++) {
              if (Math.hypot(samples[i].x - x, samples[i].y - y) < Math.hypot(samples[best].x - x, samples[best].y - y)) best = i;
            }
            from = best;
            return best / 600;
          });

          // How much of the pinned scroll each stop and each leg takes. Longer legs get more.
          const HOLDS = STOPS.map((_, i) => (i === 0 ? 1.1 : i === last ? 1.3 : 0.9));
          const share = stopAt.slice(1).map((at, i) => at - stopAt[i]);
          const LEGS = share.map((size) => 0.45 + size * 2);
          const total = [...HOLDS, ...LEGS].reduce((sum, value) => sum + value, 0);
          const holdStart: number[] = [];
          let cursor = 0;
          HOLDS.forEach((hold, i) => { holdStart.push(cursor / total); cursor += hold + (LEGS[i] ?? 0); });
          const holdEnd = holdStart.map((start, i) => start + HOLDS[i] / total);

          const ease = gsap.parseEase("power2.inOut");
          const place = (progress: number) => {
            let index = 0;
            while (index < last && progress >= holdStart[index + 1]) index++;
            const leg = index < last ? clamp01((progress - holdEnd[index]) / (holdStart[index + 1] - holdEnd[index])) : 0;
            const along = index < last ? stopAt[index] + (stopAt[index + 1] - stopAt[index]) * ease(leg) : 1;
            // On a very long leg the card steps aside so the view is clear.
            const card = share[index] > 0.42 && leg > 0.08 && leg < 0.8 ? -1 : leg > 0.6 ? index + 1 : index;
            return { index: leg > 0.6 ? index + 1 : index, card, along };
          };

          gsap.set(route, { strokeDasharray: length });
          let shown = -1;
          let shownCard = -2;

          // The scroll sets where the vehicle should be; vehicles.ts decides how it gets there.
          const vehicle = (site.vehicle === "car" ? createCar : createPlane)({ gsap, element, route, map });

          const travel = (progress: number, jump: boolean) => {
            const { index, card: cardIndex, along } = place(progress);
            // Off screen or after a resize there is nothing to animate, so just be there.
            vehicle.go(length * along, jump);

            if (cardIndex !== shownCard) {
              shownCard = cardIndex;
              cards.forEach((card, i) => { if (i === cardIndex) card.dataset.active = "true"; else delete card.dataset.active; });
            }
            if (index !== shown) {
              shown = index;
              stops.forEach((stop, i) => { stop.dataset.state = i < index ? "done" : i === index ? "now" : "next"; });
            }
            finish.dataset.show = progress > holdStart[last] + 0.03 ? "true" : "false";
          };

          const trigger = ScrollTrigger.create({
            trigger: track, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true,
            onUpdate: (self) => travel(self.progress, false),
            onRefresh: (self) => travel(self.progress, true),
          });
          travel(trigger.progress, true);
          gsap.ticker.add(vehicle.step);

          const goTo = (event: Event) => {
            const { index } = (event as CustomEvent<{ index: number }>).detail;
            if (index === shown) return;
            lenis.scrollTo(trigger.start + ((holdStart[index] + holdEnd[index]) / 2) * (trigger.end - trigger.start), { duration: 1.6 });
          };
          window.addEventListener("portfolio:go-to", goTo);
          return () => {
            gsap.ticker.remove(vehicle.step);
            window.removeEventListener("portfolio:go-to", goTo);
            vehicle.clear();
          };
        }
      });

      /* Fonts change text heights, so measure again once they are in. */
      document.fonts?.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });

      cleanup = () => {
        mm.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    void setup();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <>{children}</>;
}

