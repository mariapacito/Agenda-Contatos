import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const caminhoArquivo = join(__dirname, "data.json");

export async function lerDados() {
  try {
    const texto = await readFile(caminhoArquivo, "utf-8");
    return JSON.parse(texto);
  } catch (erro) {
    if (erro.code === "ENOENT") {
      return [];
    }
    throw erro; 
  }
}

export async function salvarDados(dados) {
  const texto = JSON.stringify(dados, null, 2); 
  await writeFile(caminhoArquivo, texto, "utf-8");
}