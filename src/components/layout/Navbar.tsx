"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { portalHref } from "@/lib/sitio";
import { cn } from "@/lib/utils";

const LINKS = [
  { name: "Inicio", href: "/" },
  { name: "Hogar", href: "/hogar" },
  { name: "Empresas", href: "/empresas" },
  { name: "Ayuda", href: "/ayuda" },
  { name: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [solida, setSolida] = useState(false);
  const barra = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);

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
      href={href}
      title={`${name} DelRio Internet`}
      aria-current={pathname === href ? "page" : undefined}
      onClick={() => menu.current?.removeAttribute("open")}
    >
      {name}
    </Link>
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
          href="/"
          title="Página principal de DelRio Internet"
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
        <nav className="nb-links" aria-label="Principal">
          {enlaces}
        </nav>
        <a
          className="nb-portal"
          href={portalHref}
          title="Portal DelRio Internet"
        >
          Portal Clientes
        </a>
        <details ref={menu} className="nb-menu">
          <summary aria-label="Abrir el menú">
            <span />
            <span />
          </summary>
          <nav aria-label="Menú">{enlaces}</nav>
        </details>
      </div>
    </header>
  );
}
