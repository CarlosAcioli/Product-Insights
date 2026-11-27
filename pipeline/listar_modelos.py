"""Lista os modelos que a SUA chave consegue usar (texto e embeddings)."""
import sys

from pipeline import config


def main() -> int:
    config.carregar_env()
    chave = config.env("GEMINI_API_KEY")
    if not chave:
        print("GEMINI_API_KEY não encontrada no .env.")
        return 2
    try:
        from google import genai
    except ImportError:
        print("Instale as dependências: pip install -r requirements.txt")
        return 2
    client = genai.Client(api_key=chave)
    geracao, embeddings = [], []
    for m in client.models.list():
        acoes = list(getattr(m, "supported_actions", None) or [])
        nome = (m.name or "").replace("models/", "")
        if "embedContent" in acoes or "embed" in nome.lower():
            embeddings.append(nome)
        elif "generateContent" in acoes:
            geracao.append(nome)
    print("\nModelos de TEXTO (use um deles em GEMINI_LLM_MODEL):")
    for n in sorted(geracao):
        print("  ", n)
    print("\nModelos de EMBEDDING (use um deles em GEMINI_EMBED_MODEL):")
    for n in sorted(embeddings):
        print("  ", n)
    return 0


if __name__ == "__main__":
    sys.exit(main())
