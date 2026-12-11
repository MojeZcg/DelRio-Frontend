"use client";
import { IDIOMAS, LOCALES, NOMBRES, ruta, sinIdioma } from "@/i18n/idiomas";
import type { ClaveCliente } from "@/i18n/textos";
import { useIdioma } from "@/i18n/cliente";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Globe } from "lucide-react";
import { portalHref } from "@/lib/sitio";
import { cn } from "@/lib/utils";

const LINKS: { name: ClaveCliente; href: string }[] = [
  { name: "Inicio", href: "/" },
  { name: "Hogar", href: "/hogar" },
  { name: "Empresas", href: "/empresas" },
  { name: "Ayuda", href: "/ayuda" },
  { name: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const { lang, t, enlace } = useIdioma();
  const pathname = sinIdioma(usePathname());
  const [solida, setSolida] = useState(false);
  const barra = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const selector = useRef<HTMLDetailsElement>(null);

  // El selector de idioma se cierra al tocar afuera o con Escape.
  useEffect(() => {
    const cerrar = (e: Event) => {
      const s = selector.current;
      if (!s?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        s.querySelector("summary")?.focus();
      } else if (s.contains(e.target as Node)) return;
      s.open = false;
    };
    document.addEventListener("pointerdown", cerrar);
    document.addEventListener("keydown", cerrar);
    return () => {
      document.removeEventListener("pointerdown", cerrar);
      document.removeEventListener("keydown", cerrar);
    };
  }, []);

  useEffect(() => {
    // El alto se mide aparte: leerlo en cada paso del scroll traba la página.
    let alto = 0;
    const alBajar = () => {
      setSolida(scrollY > 40);
      if (barra.current)
        barra.current.style.transform = `scaleX(${alto > 0 ? scrollY / alto : 0})`;
    };
    const medir = new ResizeObserver(() => {
      alto = document.documentElement.scrollHeight - innerHeight;
      alBajar();
    });
    medir.observe(document.body);
    addEventListener("scroll", alBajar, { passive: true });
    return () => {
      medir.disconnect();
      removeEventListener("scroll", alBajar);
    };
  }, [pathname]);

  // Ayuda arranca sobre un cielo claro: ahí el menú va con letras oscuras.
  const clara = pathname === "/ayuda" && !solida;
  // Las páginas sin portada (términos, errores) necesitan el fondo siempre.
  const conPortada = LINKS.some((l) => l.href === pathname);

  const enlaces = LINKS.map(({ name, href }) => (
    <Link
      key={href}
      href={enlace(href)}
      title={`${t(name)} DelRio Internet`}
      aria-current={pathname === href ? "page" : undefined}
      onClick={() => menu.current?.removeAttribute("open")}
    >
      {t(name)}
    </Link>
  ));

  // Enlaces comunes: al cambiar de idioma la página se carga de nuevo.
  const idiomas = IDIOMAS.map((l) => (
    <a
      key={l}
      href={ruta(l, pathname)}
      hrefLang={LOCALES[l]}
      lang={LOCALES[l]}
      aria-current={l === lang ? "true" : undefined}
    >
      {NOMBRES[l]}
    </a>
  ));

  return (
    <header
      className={cn(
        "nb",
        (solida || !conPortada) && "nb-solida",
        clara && "nb-clara",
      )}
    >
      <div ref={barra} className="nb-avance" aria-hidden="true" />
      <div className="nb-in">
        <Link
          href={enlace("/")}
          title={t("Página principal de DelRio Internet")}
          className="nb-logo"
        >
          <Image
            src={clara ? "/logo-delrio.svg" : "/logo-delrio-blanco.svg"}
            alt="DelRio Internet"
            width={852}
            height={438}
            unoptimized
            priority
          />
        </Link>
        <nav className="nb-links" aria-label={t("Principal")}>
          {enlaces}
        </nav>
        <details ref={selector} className="nb-idioma">
          <summary
            aria-label={t("Idioma: {nombre}", { nombre: NOMBRES[lang] })}
          >
            <Globe aria-hidden="true" />
            {lang.toUpperCase()}
          </summary>
          <div>{idiomas}</div>
        </details>
        <a
          className="nb-portal"
          href={portalHref}
          title={t("Portal DelRio Internet")}
        >
          {t("Portal Clientes")}
        </a>
        <details ref={menu} className="nb-menu">
          <summary aria-label={t("Abrir el menú")}>
            <span />
            <span />
          </summary>
          <div className="nb-caja">
            <nav aria-label={t("Menú")}>{enlaces}</nav>
            <div className="nb-idiomas">{idiomas}</div>
          </div>
        </details>
      </div>
    </header>
  );
}
