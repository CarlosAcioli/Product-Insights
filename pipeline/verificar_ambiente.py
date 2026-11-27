"""Confere a versão do Python e se as bibliotecas instalam/importam."""
import importlib
import sys

NECESSARIAS_ETAPA_2 = [("pydantic", "pydantic"), ("google.genai", "google-genai"),
                       ("dotenv", "python-dotenv")]
NECESSARIAS_ETAPA_3 = [("numpy", "numpy"), ("pandas", "pandas"), ("sklearn", "scikit-learn")]


def checar(lista):
    faltando = []
    for modulo, pacote in lista:
        try:
            m = importlib.import_module(modulo)
            print(f"  OK     {pacote} {getattr(m, '__version__', '')}")
        except Exception as e:  # noqa: BLE001
            print(f"  FALTA  {pacote} ({type(e).__name__})")
            faltando.append(pacote)
    return faltando


def main() -> int:
    print(f"Python {sys.version.split()[0]}\n")
    print("Etapa 2 (extração):")
    f2 = checar(NECESSARIAS_ETAPA_2)
    print("\nEtapa 3 (agrupamento) — só será necessário adiante:")
    checar(NECESSARIAS_ETAPA_3)
    return 1 if f2 else 0


if __name__ == "__main__":
    sys.exit(main())
