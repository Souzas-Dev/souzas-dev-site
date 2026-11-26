// Testes de fumaça do site já compilado.
//
// Sobem o servidor de produção (`next start`) sobre o resultado de
// `npm run build` e verificam, por HTTP, o que cada página pública
// precisa ter: status, título, metadata, dados estruturados, navegação
// acessível e cabeçalhos de segurança.
//
// Uso: npm run build && npm test

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { after, before, describe, test } from "node:test";

// Arquivos de configuração sem imports, carregados direto pelo Node.
import { publicRoutes } from "../src/config/routes.ts";
import { siteConfig } from "../src/config/site.ts";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const brandSuffix = ` | ${siteConfig.name}`;

let server;
let baseUrl;

function findFreePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(0, () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`next start terminou com código ${server.exitCode}`);
    }

    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error("next start não respondeu a tempo");
}

async function get(path) {
  const response = await fetch(new URL(path, baseUrl), { redirect: "manual" });
  return { response, body: await response.text() };
}

function metaContent(html, attribute, name) {
  const pattern = new RegExp(
    `<meta ${attribute}="${name}" content="([^"]*)"`,
  );
  return html.match(pattern)?.[1];
}

before(async () => {
  const port = await findFreePort();
  baseUrl = `http://localhost:${port}`;

  server = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
    stdio: ["ignore", "ignore", "inherit"],
  });

  await waitForServer(baseUrl);
});

after(() => {
  server?.kill();
});

describe("rotas públicas", () => {
  for (const { path } of publicRoutes) {
    test(path, async () => {
      const { response, body } = await get(path);

      assert.equal(response.status, 200);

      const title = body.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
      if (path === "/") {
        assert.ok(title.startsWith(siteConfig.name), `título: ${title}`);
      } else {
        assert.ok(title.endsWith(brandSuffix), `título sem a marca: ${title}`);
      }

      const description = metaContent(body, "name", "description");
      assert.ok(description && description.length >= 50, "descrição curta ou ausente");

      const canonical = body.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
      assert.equal(
        canonical?.replace(/\/$/, ""),
        new URL(path, siteConfig.url).toString().replace(/\/$/, ""),
      );

      assert.ok(metaContent(body, "property", "og:image"), "sem og:image");
      assert.ok(metaContent(body, "name", "twitter:image"), "sem twitter:image");

      assert.equal((body.match(/<h1[\s>]/g) ?? []).length, 1, "deve haver um único h1");

      assert.match(body, /<a class="skip-link" href="#conteudo-principal"/);
      assert.match(body, /<main id="conteudo-principal"/);

      const jsonLd = body.match(
        /<script type="application\/ld\+json">([^<]*)<\/script>/,
      )?.[1];
      assert.ok(jsonLd, "sem JSON-LD");
      const types = JSON.parse(jsonLd)["@graph"].map((node) => node["@type"]);
      assert.deepEqual(types, ["ProfessionalService", "WebSite"]);
    });
  }

  test("o menu marca a página atual", async () => {
    // Ordem dos atributos indiferente; mensagem curta em caso de falha.
    const currentLink = (state) =>
      new RegExp(`<a class="site-header__link"[^>]*aria-current="${state}"[^>]*>Serviços</a>`);

    const { body } = await get("/servicos");
    assert.ok(currentLink("page").test(body), "Serviços sem aria-current=page");

    const { body: subpage } = await get("/servicos/landing-pages");
    assert.ok(currentLink("true").test(subpage), "Serviços sem aria-current=true");
  });

  test("contato leva ao WhatsApp e ao e-mail", async () => {
    const { whatsapp, email } = siteConfig.contact;
    const escapedWhatsApp = whatsapp.url.replaceAll("&", "&amp;");

    const { body } = await get("/");
    assert.ok(body.includes(`href="${escapedWhatsApp}"`), "home sem link do WhatsApp");
    assert.ok(body.includes(`href="mailto:${email}"`), "home sem link de e-mail");
    assert.ok(body.includes(whatsapp.display), "home sem o número exibido");
    assert.ok(!body.includes("/#contato\""), "ainda há link para /#contato");

    const jsonLd = JSON.parse(
      body.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1],
    );
    const business = jsonLd["@graph"][0];
    assert.equal(business.telephone, whatsapp.phone);
    assert.equal(business.email, email);

    // Páginas de serviço: botão principal vai direto ao WhatsApp.
    const { body: service } = await get("/servicos/landing-pages");
    assert.ok(service.includes(`href="${escapedWhatsApp}"`), "serviço sem WhatsApp");
  });

  test("cada rota tem imagem de compartilhamento", async () => {
    for (const { path } of publicRoutes) {
      const imagePath = path === "/" ? "/opengraph-image" : `${path}/opengraph-image`;
      const { response } = await get(imagePath);
      assert.equal(response.status, 200, imagePath);
      assert.equal(response.headers.get("content-type"), "image/png", imagePath);
    }
  });
});

describe("arquivos de sistema", () => {
  test("sitemap.xml lista todas as rotas com data", async () => {
    const { response, body } = await get("/sitemap.xml");
    assert.equal(response.status, 200);

    for (const { path, lastModified } of publicRoutes) {
      assert.match(lastModified, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(!Number.isNaN(Date.parse(lastModified)), `data inválida: ${path}`);

      const url = new URL(path, siteConfig.url).toString();
      assert.ok(body.includes(`<loc>${url}</loc>`), `sitemap sem ${url}`);
    }

    assert.equal(
      (body.match(/<lastmod>/g) ?? []).length,
      publicRoutes.length,
    );
  });

  test("robots.txt aponta para o sitemap", async () => {
    const { response, body } = await get("/robots.txt");
    assert.equal(response.status, 200);
    assert.match(body, /Sitemap: .*\/sitemap\.xml/);
  });

  test("rota inexistente responde 404 sem indexação", async () => {
    const { response, body } = await get("/rota-que-nao-existe");
    assert.equal(response.status, 404);
    assert.match(body, /<meta name="robots" content="noindex"/);
    assert.match(body, new RegExp(`<title>Página não encontrada${brandSuffix.replace("|", "\\|")}</title>`));
  });
});

describe("cabeçalhos de segurança", () => {
  test("presentes na resposta", async () => {
    const { response } = await get("/");
    const headers = response.headers;

    assert.match(headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
    assert.match(headers.get("strict-transport-security") ?? "", /max-age=\d+; includeSubDomains/);
    assert.equal(headers.get("x-content-type-options"), "nosniff");
    assert.equal(headers.get("x-frame-options"), "DENY");
    assert.equal(headers.get("x-powered-by"), null);
  });
});
