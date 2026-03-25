/* eslint-disable no-console */
/**
 * Extrai entry IDs diretamente do HTML público do Google Forms.
 *
 * Uso:
 *   node scripts/extract-form-entries.js "https://docs.google.com/forms/d/e/<ID>/viewform"
 */

const DEFAULT_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfZB69rG8aDz0N0zAixCM6R-l1PIGcdelRJdiURxYzfj8WV0w/viewform";

function uniq(arr) {
  return [...new Set(arr)];
}

function pickContext(str, index, size = 140) {
  const start = Math.max(0, index - size);
  const end = Math.min(str.length, index + size);
  return str.slice(start, end).replace(/\s+/g, " ").trim();
}

async function main() {
  const url = process.argv[2] || DEFAULT_URL;
  const res = await fetch(url, {
    redirect: "follow",
    headers: {
      // Alguns endpoints entregam HTML reduzido para user-agents "genéricos".
      // Enviamos um UA de navegador para obter o HTML completo com entry IDs.
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
      "accept-language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7"
    }
  });
  const html = await res.text();

  // Tenta extrair a estrutura "FB_PUBLIC_LOAD_DATA_" (onde o Google Forms guarda os IDs).
  let loadData = null;
  const marker = "FB_PUBLIC_LOAD_DATA_";
  const mi = html.indexOf(marker);
  if (mi >= 0) {
    const eq = html.indexOf("=", mi);
    const semi = html.indexOf(";</script>", eq);
    if (eq >= 0 && semi >= 0) {
      const jsArrayLiteral = html.slice(eq + 1, semi + 1).trim(); // inclui ';'
      try {
        // Avalia em sandbox: define FB_PUBLIC_LOAD_DATA_ e retorna o valor.
        // eslint-disable-next-line global-require
        const vm = require("vm");
        loadData = vm.runInNewContext(`var FB_PUBLIC_LOAD_DATA_ = ${jsArrayLiteral} FB_PUBLIC_LOAD_DATA_`);
      } catch (e) {
        loadData = null;
      }
    }
  }

  const allEntry = uniq(html.match(/entry\.\d+(?:_sentinel)?/g) || []).sort();
  const textarea = [];
  const inputs = [];

  // textarea name="entry.123"
  for (const m of html.matchAll(/<textarea[^>]+name="(entry\.\d+)"[^>]*>/g)) {
    textarea.push({ entry: m[1], at: m.index });
  }

  // input name="entry.123" type="..."
  for (const m of html.matchAll(
    /<input[^>]+name="(entry\.\d+(?:_sentinel)?)"[^>]*>/g
  )) {
    const snippet = m[0];
    const type = (snippet.match(/type="([^"]+)"/) || [])[1] || "(sem type)";
    inputs.push({ entry: m[1], type, at: m.index });
  }

  const fbzx =
    (html.match(/name="fbzx"\s+value="([^"]+)"/) || [])[1] || null;

  console.log("URL:", url);
  console.log("HTTP:", res.status);
  console.log("");
  console.log("fbzx:", fbzx ? fbzx : "(não encontrado no HTML)");
  console.log("");

  if (loadData) {
    const blob = JSON.stringify(loadData);
    console.log("FB_PUBLIC_LOAD_DATA_:", "(encontrado)");
    const ids = ["518099565", "2014927797", "1693738350", "877086558"];
    ids.forEach((id) => {
      console.log(`- id ${id}:`, blob.includes(id) ? "presente" : "NÃO presente");
    });
    console.log("");
  } else {
    console.log("FB_PUBLIC_LOAD_DATA_:", "(não encontrado)");
    console.log("");
  }

  console.log("Entries (todos):", allEntry.join(", "));
  console.log("");

  const textareaEntries = uniq(textarea.map((t) => t.entry));
  console.log("Entries em <textarea>:", textareaEntries.join(", ") || "(nenhum)");

  // Mostrar contexto de cada textarea para ajudar a identificar o campo real de mensagem
  for (const t of textarea) {
    console.log("");
    console.log("textarea:", t.entry);
    console.log("contexto:", pickContext(html, t.at));
  }

  console.log("");
  const inputEntries = uniq(inputs.map((i) => `${i.entry} :: ${i.type}`));
  console.log("Entries em <input> (name :: type) [amostra]:");
  inputEntries.slice(0, 60).forEach((x) => console.log("-", x));

  // Contexto dos 4 campos que estamos usando hoje
  const expected = [
    "entry.518099565",
    "entry.2014927797",
    "entry.1693738350",
    "entry.877086558"
  ];
  for (const e of expected) {
    const idx = html.indexOf(`name="${e}"`);
    console.log("");
    console.log("PROCURANDO:", e, idx >= 0 ? "(encontrado)" : "(NÃO encontrado)");
    if (idx >= 0) console.log("contexto:", pickContext(html, idx));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

