"use client";

import { useEffect } from "react";

/**
 * Animaciones atadas al scroll. GSAP se baja recién después de mostrar la
 * página, así no compite con la carga. Con "reducir movimiento" no se baja.
 * Las de entrada (portada, cable, casa) son CSS y están en diseno.css.
 */
export default function Animaciones() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelado = false;
    let limpiar = () => {};

    const arrancar = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelado) return;
      gsap.registerPlugin(ScrollTrigger);
      const celular = matchMedia("(max-width: 820px)").matches;
      const $ = (s: string) => document.querySelector<HTMLElement>(s);
      const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
      const bajas: (() => void)[] = [];

      // Las opiniones llegan después y cambian el alto: hay que volver a medir,
      // pero nunca mientras se está bajando.
      let espera = 0;
      let medido = document.body.offsetHeight;
      const medir = () => {
        if (document.body.offsetHeight === medido) return;
        if (ScrollTrigger.isScrolling()) {
          espera = window.setTimeout(medir, 200);
          return;
        }
        medido = document.body.offsetHeight;
        ScrollTrigger.refresh();
      };
      const alto = new ResizeObserver(() => {
        clearTimeout(espera);
        espera = window.setTimeout(medir, 200);
      });
      alto.observe(document.body);
      bajas.push(() => {
        clearTimeout(espera);
        alto.disconnect();
      });

      const ctx = gsap.context(() => {
        // Portada: amanece mientras se baja.
        if ($(".escena")) {
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: ".escena",
                start: "top top",
                end: "bottom bottom",
                scrub: 0.6,
              },
            })
            .fromTo(
              ".t1",
              { y: 0, autoAlpha: 1 },
              { y: -90, autoAlpha: 0, duration: 0.3 },
              0,
            )
            .fromTo(
              ".cielo, .escena .cz.dia, .escena .cz.sol",
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.5 },
              0.15,
            )
            .fromTo(
              ".escena .cz.noche",
              { autoAlpha: 1 },
              { autoAlpha: 0, duration: 0.4 },
              0.35,
            )
            .fromTo(
              ".escena .cz.sol",
              { y: () => innerHeight * 0.42 },
              { y: 0, duration: 0.85 },
              0.15,
            )
            .fromTo(".escena .k-lejos", { y: 0 }, { y: -50, duration: 1 }, 0)
            .fromTo(".escena .k-medio", { y: 0 }, { y: -24, duration: 1 }, 0)
            .fromTo(
              ".t2",
              { autoAlpha: 0, y: 50 },
              { autoAlpha: 1, y: 0, duration: 0.25 },
              0.5,
            );
        }
        if ($(".cab")) {
          gsap.to(".cab .k-lejos", {
            y: 40,
            ease: "none",
            scrollTrigger: {
              trigger: ".cab",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
        // Planes: entran en abanico y después siguen al mouse. Si ya están a la
        // vista no se animan: desaparecerían para volver a entrar.
        const tarjetas = $("#plans");
        if (
          tarjetas &&
          tarjetas.getBoundingClientRect().top > innerHeight * 0.85
        ) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: "#plans", start: "top 85%", once: true },
          });
          tl.from(".pk", {
            y: 120,
            rotationX: celular ? 0 : -18,
            transformPerspective: 1100,
            opacity: 0,
            transformOrigin: "50% 100%",
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
          }).from(
            ".pk-hilo i",
            {
              scaleX: 0,
              transformOrigin: "0 50%",
              duration: 1.3,
              stagger: 0.12,
              ease: "power3.inOut",
            },
            0.35,
          );
          if (matchMedia("(hover: hover)").matches)
            tl.eventCallback("onComplete", () =>
              $$(".pk").forEach((k) => {
                const rx = gsap.quickTo(k, "rotationX", {
                  duration: 0.5,
                  ease: "power3",
                });
                const ry = gsap.quickTo(k, "rotationY", {
                  duration: 0.5,
                  ease: "power3",
                });
                const mover = (e: PointerEvent) => {
                  const r = k.getBoundingClientRect();
                  ry(((e.clientX - r.left) / r.width - 0.5) * 9);
                  rx((0.5 - (e.clientY - r.top) / r.height) * 7);
                };
                const soltar = () => {
                  rx(0);
                  ry(0);
                };
                k.addEventListener("pointermove", mover);
                k.addEventListener("pointerleave", soltar);
                bajas.push(() => {
                  k.removeEventListener("pointermove", mover);
                  k.removeEventListener("pointerleave", soltar);
                });
              }),
            );
        }
        // Fotos en diagonal: el corte se abre y la imagen se desplaza.
        $$(".corte").forEach((e) => {
          gsap.fromTo(
            e.firstElementChild,
            { yPercent: -14 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: e,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
          if (celular) return;
          const fin = 100 - (320 / e.offsetWidth) * 100;
          gsap.fromTo(
            e,
            { clipPath: "polygon(0% 0%, 46% 0%, 0% 100%, 0% 100%)" },
            {
              clipPath: `polygon(0% 0%, 100% 0%, ${fin}% 100%, 0% 100%)`,
              ease: "none",
              scrollTrigger: {
                trigger: e,
                start: "top 85%",
                end: "top 15%",
                scrub: true,
              },
            },
          );
        });
        if ($(".hh-f img"))
          gsap.to(".hh-f img", {
            yPercent: -9,
            ease: "none",
            scrollTrigger: {
              trigger: ".hh",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        // Red interna: el hilo recorre la casa y prende cada ambiente.
        const plano = $(".plano");
        if (plano) {
          const cuartos = $$(".cuarto"),
            bocas = $$(".boca"),
            hilo = plano.querySelector<SVGPathElement>(".tendido")!;
          const momentos = [0.21, 0.385, 0.52, 0.695, 0.86, 0.985];
          const pintar = (p: number) => {
            // Directo: GSAP redondea los píxeles y acá el cable entero mide 1.
            hilo.style.strokeDashoffset = `${1 - p}`;
            plano.classList.toggle("listo", p >= 0.985);
            momentos.forEach((m, i) => {
              cuartos[i].classList.toggle("on", p >= m);
              bocas[i].classList.toggle("on", p >= m);
            });
          };
          plano.classList.add("vivo");
          pintar(0);
          const avance = { p: 0 };
          gsap.to(avance, {
            p: 1,
            ease: "none",
            onUpdate: () => pintar(avance.p),
            scrollTrigger: {
              trigger: ".plano",
              start: "top 88%",
              end: "center 58%",
              scrub: 0.5,
            },
          });
        }
        // La frase se va leyendo.
        if ($(".frase"))
          gsap.fromTo(
            ".frase span",
            { opacity: 0.13 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: ".frase",
                start: "top 80%",
                end: "top 25%",
                scrub: true,
              },
            },
          );
        // Pasos: el hilo se tiende.
        if ($(".hilo-p")) {
          const st = {
            trigger: ".hilo-p",
            start: "top 80%",
            end: "top 30%",
            scrub: true,
          };
          gsap.fromTo(
            ".hilo-p",
            { clipPath: "inset(-10px 100% -10px 0px)" },
            {
              clipPath: "inset(-10px 0% -10px 0px)",
              ease: "none",
              scrollTrigger: st,
            },
          );
          gsap.from(".pasos li", {
            opacity: 0.15,
            stagger: 0.3,
            ease: "none",
            scrollTrigger: st,
          });
        }
        if ($(".bene"))
          gsap.from(".bene li", {
            clipPath: "inset(0% 100% 0% 0%)",
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: ".bene ul",
              start: "top 85%",
              once: true,
            },
          });
      });
      limpiar = () => {
        bajas.forEach((b) => b());
        ctx.revert();
      };
    };

    const ocioso = window.requestIdleCallback
      ? window.requestIdleCallback(arrancar, { timeout: 1500 })
      : window.setTimeout(arrancar, 300);
    return () => {
      cancelado = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(ocioso);
      else clearTimeout(ocioso);
      limpiar();
    };
  }, []);

  // Lo que se mueve solo descansa mientras no se ve.
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(({ target, isIntersecting }) => {
          target.classList.toggle("quieto", !isIntersecting);
          target
            .querySelectorAll("svg")
            .forEach((s) =>
              isIntersecting ? s.unpauseAnimations() : s.pauseAnimations(),
            );
        }),
      { rootMargin: "100px" },
    );
    document
      .querySelectorAll(".paisaje, .rows, .plano")
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Anclas suaves por JS: con scroll-behavior en CSS, ScrollTrigger mide mal.
  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const destino = a && a.hash.length > 1 && document.querySelector(a.hash);
      if (!destino) return;
      e.preventDefault();
      destino.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", a.hash);
    };
    document.addEventListener("click", alClic);
    return () => document.removeEventListener("click", alClic);
  }, []);

  return null;
}
