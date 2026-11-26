import type { NextConfig } from "next";

const allowedDevOrigins = process.env.NEXT_ALLOWED_DEV_ORIGINS
  ?.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Cabeçalhos aplicados a todas as respostas da aplicação.
// A CSP abaixo é parcial de propósito: restringe iframes, <base>,
// destino de formulários e plugins, sem bloquear os scripts inline
// que o Next.js usa na hidratação. Uma CSP completa (script-src com
// nonce) deve ser adicionada junto com o backend e testada no navegador.
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "object-src 'none'",
    ].join("; "),
  },
  // HSTS: só HTTPS por 2 anos, incluindo subdomínios. Definido aqui para
  // não depender da configuração da hospedagem. "preload" fica de fora
  // até a decisão de inscrever o domínio em hstspreload.org.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  allowedDevOrigins,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
