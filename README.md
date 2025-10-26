# Enigma — site (versão polida)

Arquivos incluídos:
- `index.html` — tela inicial com campo de senha e animações.
- `next.html` — página de destino após sucesso.
- `style.css` — estilos, responsivo.
- `script.js` — lógica de senha (client-side) e UX.
- `README.md` — este arquivo.

## Como usar
1. Edite `script.js` para alterar as senhas (const PASSWORDS).
2. Teste localmente com um servidor simples:
   - Python 3: `python -m http.server 8000` e abra `http://localhost:8000`
3. Suba para o GitHub (ou Vercel / Netlify) e publique.
   - Lembre-se: a senha está no JS (client-side) — não é segura para proteção real.

## Sugestões de evolução
- Mover validação para backend (Vercel functions, Firebase, Supabase).
- Usar hashing e comparações no servidor.
- Adicionar analytics e registro de tentativas (para monitorar ataques).
