# Product Insights (protótipo)

Protótipo do Desafio de Inovação YouShop 2027. **Todos os dados são fictícios.**

Fluxo: Feedback → Padrão → Evidência → Hipótese → Experimento → Decisão.

## Preparar o ambiente (uma vez)

Windows (PowerShell):
```
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```
macOS/Linux:
```
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```
Abra o `.env` e cole sua chave em `GEMINI_API_KEY=`. **Nunca** envie o `.env` ao GitHub (já está no `.gitignore`).

Se `pip install` falhar com Python 3.15 (erro de compilação, "Rust", "wheel"), crie o ambiente com 3.13 ou 3.14:
`py -3.13 -m venv .venv` (Windows) ou `python3.13 -m venv .venv`.

## Verificações

```
python -m pipeline.verificar_ambiente      # versões e bibliotecas
python -m pipeline.listar_modelos          # modelos disponíveis na sua chave
python -m unittest discover -s tests -v    # testes (nenhum chama a API)
```
Depois de escolher o modelo, preencha `GEMINI_LLM_MODEL` no `.env`.

## Etapa 2: extração estruturada

```
python -m pipeline.run_extraction --limite 5   # teste com 5 relatos
python -m pipeline.run_extraction              # todos
```
Resultado: `data/processed/extracoes.json`. Respostas ficam em cache (`data/cache/`, não versionado), então repetir o comando não gasta cota.

Status de cada relato: `ok`, `alerta` (extração válida com aviso), `revisar` (IA não passou na validação) e `erro_api`.

## Etapa 3: embeddings e agrupamento semântico

No `.env`, preencha também `GEMINI_EMBED_MODEL` (use `python -m pipeline.listar_modelos`).
Opcionais: `EMBED_DIM` (ex.: 768) e `EMBED_TASK_TYPE` (`NENHUM` desliga o tipo de tarefa, caso o modelo reclame).

```
python -m pipeline.ajustar_agrupamento --gabarito   # tabela de limiares (+ conferência interna)
python -m pipeline.run_agrupamento                  # agrupa e imprime os grupos
python -m pipeline.run_agrupamento --limiar 0.40    # com outro limiar
```
Resultado: `data/processed/agrupamento.json`. Os vetores ficam em cache (`data/cache/embeddings.json`).
O `--gabarito` só existe para conferir a descoberta; o pipeline normal nunca lê o gabarito.
