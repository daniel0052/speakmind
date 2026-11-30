---
status: draft
---
# Segurança (trilha low, ASVS nível 1)

## Modelo de ameaças
| O que proteger | De quem/o quê | Como |
|---|---|---|
| Progresso do aluno (localStorage) | Corrupção, arquivo importado malicioso ou inválido | Validação de esquema na leitura e na importação; limite de tamanho do arquivo (1 MB); nunca `eval` |
| Página | XSS via conteúdo ou nome do aluno | Preact escapa texto; proibido `dangerouslySetInnerHTML`; CSP via meta |
| Cadeia de dependências | Pacote vulnerável | Lockfile, `npm audit` no CI, Dependabot, poucas dependências |
| Prompts copiados para IA | — | Só texto montado localmente; nenhuma chamada a IA ou envio de dados |

## Checklist
- [x] Sem segredos no repositório (não há nenhum; NFR-SEC-04)
- [x] Saída escapada; lint proíbe `dangerouslySetInnerHTML` e `innerHTML` (NFR-SEC-01)
- [x] CSP meta: `default-src 'self'; img-src 'self' data: https://i.ytimg.com; frame-src https://www.youtube-nocookie.com; connect-src 'self'; style-src 'self'; script-src 'self'; font-src 'self' data:` (NFR-SEC-02) — em `vite.config.ts`, só no build
- [x] `<meta name="referrer" content="no-referrer">`; links externos com `rel="noopener noreferrer"`
- [x] HTTPS (padrão do GitHub Pages) (NFR-SEC-02)
- [x] Dependências fixadas, `npm audit` e Dependabot (NFR-SEC-03)
- [x] Validação do localStorage e do arquivo importado, com limite de 1 MB (NFR-SEC-05)
- [ ] Senhas, validação no servidor, SQL: não se aplicam (sem back-end nem contas)
- [ ] LGPD: só um apelido local, nunca enviado; não se aplica tratamento por terceiros
