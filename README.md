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

## Etapas 4 a 6 e o site

```
python -m pipeline.run_priorizacao     # padrões finais + nota de prioridade + evidências
python -m pipeline.run_analise         # hipótese, experimento e métrica por padrão (IA)
python -m pipeline.exportar_site       # gera docs/data/dados.js para o site
```
O site é a pasta `docs/` (HTML estático, sem servidor, sem chave de API). Para ver localmente,
abra `docs/index.html` no navegador. Para remover o ajuste de pesos da interface, mude
`AJUSTE_PESOS` para `false` no início do script de `docs/index.html`.

## Publicar no GitHub Pages

1. Confira que o `.env` NÃO será enviado: `git check-ignore -v .env` deve mostrar a linha do `.gitignore`.
2. Na raiz do projeto: `git init`, `git add .`, `git commit -m "Product Insights"`,
   `git branch -M main`, `git remote add origin https://github.com/CarlosAcioli/Product-Insights.git`,
   `git push -u origin main`.
3. No GitHub: Settings → Pages → Source: "Deploy from a branch" → Branch `main`, pasta `/docs` → Save.
4. Endereço (pode levar alguns minutos): https://carlosacioli.github.io/Product-Insights/
