import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

// Gera a imagem de compartilhamento (Open Graph) de uma página.
// Cada rota pública tem um opengraph-image.tsx que chama esta função;
// as imagens são geradas no build, como arquivos estáticos.

export const ogImageSize = { width: 1200, height: 630 };

type OgImageInput = {
  // Etiqueta no canto superior direito (ex.: "Serviço").
  tag: string;
  title: string;
  // Frase curta abaixo do título.
  subtitle: string;
  // Caminho da página, exibido no rodapé da imagem.
  path: string;
  // Títulos curtos (nomes de serviço ou projeto) usam fonte maior.
  size?: "default" | "large";
};

const colors = {
  background: "#080a12",
  text: "#f8fafc",
  textSoft: "#d7dce5",
  subtitle: "#aab2c3",
  muted: "#8f98aa",
  primary: "#8b5cf6",
  primaryLight: "#a78bfa",
  tag: "#c4b5fd",
  secondary: "#38bdf8",
};

const fontsDirectory = join(process.cwd(), "src/assets/fonts/og");

async function loadFonts() {
  const files = [
    { name: "Inter", file: "Inter-Regular.otf", weight: 400 },
    { name: "Inter", file: "Inter-SemiBold.otf", weight: 600 },
    { name: "Inter", file: "Inter-ExtraBold.otf", weight: 800 },
    { name: "JetBrains Mono", file: "JetBrainsMono-Medium.ttf", weight: 500 },
    { name: "JetBrains Mono", file: "JetBrainsMono-ExtraBold.ttf", weight: 800 },
  ] as const;

  return Promise.all(
    files.map(async ({ name, file, weight }) => ({
      name,
      data: await readFile(join(fontsDirectory, file)),
      weight,
      style: "normal" as const,
    })),
  );
}

export async function createOgImage({
  tag,
  title,
  subtitle,
  path,
  size = "default",
}: OgImageInput) {
  const isLarge = size === "large";
  const displayUrl = `${siteConfig.url.host}${path === "/" ? "" : path}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          padding: "64px 72px 56px",
          backgroundColor: colors.background,
          backgroundImage: [
            "radial-gradient(circle at 92% 8%, rgba(139, 92, 246, 0.34), rgba(139, 92, 246, 0) 42%)",
            "radial-gradient(circle at 4% 112%, rgba(56, 189, 248, 0.14), rgba(56, 189, 248, 0) 38%)",
          ].join(", "),
          color: colors.text,
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontWeight: 800,
              fontSize: 40,
              letterSpacing: -2.5,
            }}
          >
            <span style={{ color: colors.primaryLight }}>{"<"}</span>
            <span>Dev</span>
            <span
              style={{
                color: colors.secondary,
                marginLeft: -7,
                marginRight: -4,
              }}
            >
              .
            </span>
            <span style={{ color: colors.primaryLight }}>{">"}</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 600,
              color: colors.tag,
              border: "2px solid rgba(139, 92, 246, 0.5)",
              backgroundColor: "rgba(139, 92, 246, 0.12)",
              padding: "10px 22px",
              borderRadius: 999,
            }}
          >
            {tag}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              // Limita a largura para evitar uma palavra sozinha na
              // última linha dos títulos longos.
              maxWidth: isLarge ? 1056 : 900,
              fontSize: isLarge ? 92 : 62,
              lineHeight: 1.08,
              fontWeight: 800,
              letterSpacing: isLarge ? -3 : -1.8,
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 30,
              lineHeight: 1.35,
              color: colors.subtitle,
              maxWidth: 900,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
          }}
        >
          <span
            style={{
              fontFamily: "JetBrains Mono",
              fontWeight: 500,
              color: colors.muted,
            }}
          >
            {displayUrl}
          </span>
          <span style={{ fontWeight: 600, color: colors.textSoft }}>
            {siteConfig.name}
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 10,
            backgroundImage: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
          }}
        />
      </div>
    ),
    {
      ...ogImageSize,
      fonts: await loadFonts(),
    },
  );
}
