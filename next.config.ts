import type { NextConfig } from "next";

// Cabeceras de seguridad. El sitio no mandaba ninguna: sin X-Frame-Options ni
// frame-ancestors se lo puede embeber en un iframe ajeno y superponerle
// controles (clickjacking sobre los botones de contacto), sin HSTS la primera
// visita por http queda expuesta a que se la intercepte antes del redirect, y
// sin nosniff el navegador adivina el tipo de una respuesta y puede terminar
// ejecutando como script algo que se subió como otra cosa.
//
// A diferencia del panel, acá NO va X-Robots-Tag: este sitio tiene que indexarse.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
];

// La CSP sólo en producción, para no pelear con el HMR de `next dev`.
//
// `'unsafe-inline'` en script-src es lo que pide el bootstrap que Next inyecta
// en el HTML, más el snippet de inicialización de gtag; en style-src lo pide
// `inlineCss`, que mete el CSS en la página a propósito. `'unsafe-eval'` lo
// necesita el runtime de Next. Con eso la CSP no frena un XSS inline, pero sí
// corta lo que más importa acá: cargar scripts de un host que no esté en la
// lista, y que la página termine embebida en un iframe de otro.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  // googletagmanager: analítica, cargada de forma diferida desde Adicionales.tsx
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.128"],
  // Las páginas viven en app/[lang]. El español no lleva prefijo: "/ayuda" se
  // resuelve como "/es/ayuda" sin que cambie la dirección.
  async redirects() {
    return [
      { source: "/es", destination: "/", permanent: true },
      { source: "/es/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // Vercel no traduce los pedidos de datos de "/": sin esto, volver al inicio
      // desde otra página la recargaba entera.
      ...(process.env.VERCEL
        ? [
            {
              source: "/",
              has: [{ type: "header" as const, key: "rsc", value: "1" }],
              missing: [
                {
                  type: "header" as const,
                  key: "next-router-segment-prefetch",
                },
              ],
              destination: "/es.rsc",
            },
          ]
        : []),
      { source: "/", destination: "/es" },
      {
        source: "/:path((?!(?:es|en|de)(?:/|$)|api/|_next/|_vercel/).*)",
        destination: "/es/:path",
      },
    ];
  },
  async headers() {
    const headers = [...securityHeaders];

    // La vista previa del rediseño no se indexa; el sitio real, sí.
    if (process.env.NEXT_PUBLIC_VISTA_PREVIA) {
      headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    }

    if (process.env.NODE_ENV === "production") {
      headers.push({
        key: "Content-Security-Policy",
        value: contentSecurityPolicy,
      });
    }

    return [{ source: "/:path*", headers }];
  },
};

export default nextConfig;
