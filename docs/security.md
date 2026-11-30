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
- [ ] Sem segredos no repositório (não há nenhum; NFR-SEC-04)
- [ ] Saída escapada; lint proíbe `dangerouslySetInnerHTML` e `innerHTML` (NFR-SEC-01)
- [ ] CSP meta: `default-src 'self'; img-src 'self' data: https://i.ytimg.com; frame-src https://www.youtube-nocookie.com; connect-src 'self'; style-src 'self'; script-src 'self'` (NFR-SEC-02)
- [ ] `<meta name="referrer" content="no-referrer">`; links externos com `rel="noopener noreferrer"`
- [ ] HTTPS (padrão do GitHub Pages) (NFR-SEC-02)
- [ ] Dependências fixadas, `npm audit` e Dependabot (NFR-SEC-03)
- [ ] Validação do localStorage e do arquivo importado (NFR-SEC-05)
- [ ] Senhas, validação no servidor, SQL: não se aplicam (sem back-end nem contas)
- [ ] LGPD: só um apelido local, nunca enviado; não se aplica tratamento por terceiros
