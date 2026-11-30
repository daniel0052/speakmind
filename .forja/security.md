# Security: segurança na Forja

Referências: **OWASP Top 10** (web), **OWASP API Security Top 10** (se houver API), **OWASP ASVS** (verificação), **OWASP Top 10 para aplicações com LLM** (se o sistema usar IA) e **LGPD** (dados pessoais no Brasil). Use sempre a versão mais recente de cada uma.

## Nível por trilha
| | `low` | `high` |
|---|---|---|
| ASVS | Nível 1 | Nível 2 (Nível 3 se financeiro ou saúde crítica) |
| Onde entra | Boas práticas no código | Requisitos NFR na spec, critérios de aceite e testes |
| Revisão | Checagem automática | Security reviewer (agente) + aprovação humana |

## Controles mínimos (todas as trilhas)
- Segredos só em variáveis de ambiente; `.env` no `.gitignore`; nunca em código, log ou commit.
- Validação de entrada no servidor; consultas parametrizadas (nada de SQL concatenado).
- Saída escapada no front (contra XSS); cabeçalhos de segurança (CSP, HSTS, X-Content-Type-Options).
- Senhas com hash forte (Argon2id ou bcrypt); nunca reversível.
- Dependências fixadas, com verificação de vulnerabilidades no CI (`npm audit`, `pip-audit`, Dependabot ou equivalente).
- HTTPS em todo ambiente publicado.

## Controles extras na trilha `high`
- **Controle de acesso:** cada linha da matriz de Permissões vira teste positivo e negativo. Checagem no servidor, nunca só no front. Proteção contra acesso a recurso de outro usuário (IDOR).
- **Autenticação:** limite de tentativas, expiração de sessão, MFA para perfis administrativos, recuperação de senha segura.
- **Dados pessoais (LGPD):** mapear quais campos são pessoais ou sensíveis em `docs/data-model.md`; base legal; mínimo necessário; exportar e excluir dados do titular; criptografia em repouso para dados sensíveis.
- **Auditoria:** log de ações sensíveis (quem, o quê, quando), sem dados pessoais no log.
- **API:** autenticação em todo endpoint, limite de requisições, paginação, sem expor campos internos.
- **IA no sistema:** tratar entrada do usuário como não confiável (prompt injection), nunca dar ao modelo acesso direto a dados de outros usuários, validar a saída do modelo antes de executar algo.
- **Análise estática** (Semgrep, CodeQL ou equivalente) no CI.

## Controles por fator de risco
Leia `risk_factors` no cabeçalho do `project.md`. Cada fator marcado acrescenta os controles abaixo, **em qualquer trilha** (a trilha muda só o rigor de revisão). Fatores críticos aparecem com `*`.

### Comuns a todos os tipos
| Fator | Controles |
|---|---|
| `personal_data` | Dados básicos (nome, e-mail, telefone): aviso de privacidade; coletar só o necessário; consentimento quando a base legal for essa (ex.: newsletter); prazo de retenção; excluir a pedido; nada pessoal em log; formulário protegido contra spam (captcha ou limite) |
| `sensitive_data`* | Tudo de `personal_data`, mais: mapear campos sensíveis em `docs/data-model.md`; base legal específica (LGPD art. 11); criptografia em repouso; acesso restrito e registrado em log de auditoria; exportar dados do titular; relatório de impacto (RIPD) se o volume for grande; se a hospedagem ou algum serviço (e-mail, monitoramento, IA) guardar dados fora do Brasil, registrar a base para transferência internacional (LGPD art. 33) em ADR e perguntar ao cliente |
| `payments`* | Usar provedor de pagamento (nunca guardar cartão); validar valores no servidor; idempotência em cobranças; conciliação; webhooks assinados |
| `regulated`* | Identificar a norma aplicável (ex.: saúde, jurídico); trilha de auditoria imutável; retenção definida; ASVS nível 3 onde a norma exigir |
| `minors`* | Consentimento dos responsáveis (LGPD art. 14, ECA Digital); sem publicidade direcionada; sem coleta além do necessário; moderação de interação |
| `user_accounts` | Senha com hash forte; limite de tentativas; sessão com expiração; recuperação de senha segura; MFA para administradores |
| `third_party` | Segredos em cofre ou variável de ambiente; timeout e retentativa; tratar resposta do terceiro como não confiável; plano para indisponibilidade |
| `long_lived` | Atualização de dependências agendada; análise estática no CI; dono definido para segurança |

### web
| Fator | Controles |
|---|---|
| `file_upload` | Limitar tipo e tamanho; verificar conteúdo real do arquivo; guardar fora da pasta pública com nome aleatório; antivírus se for compartilhado |
| `admin_panel` | Rota separada; MFA obrigatório; log de toda ação; sem acesso pela mesma sessão de usuário comum |
| `user_content` | Escapar e sanitizar tudo que é exibido; moderação e denúncia; limite de publicação contra spam |

### mobile (OWASP MASVS)
| Fator | Controles |
|---|---|
| `device_permissions` | Pedir só no momento do uso, com explicação; funcionar se o usuário negar; nunca enviar ao servidor além do necessário |
| `local_sensitive_storage`* | Keychain / Keystore; nada sensível em arquivo comum ou log; limpar no logout |
| `in_app_purchases`* | Validar recibo no servidor; nunca liberar conteúdo só pela confirmação do app |
| `push_notifications` | Sem dados sensíveis no texto da notificação; token renovado e vinculado ao usuário |

### desktop
| Fator | Controles |
|---|---|
| `filesystem_access` | Acessar só pastas escolhidas pelo usuário; validar caminhos (contra `../`); nunca executar arquivo aberto |
| `elevated_privileges`* | Menor privilégio possível; separar a parte que precisa de admin; assinar instalador e executável |
| `network_service`* | Escutar só em localhost, salvo necessidade; autenticação no serviço; regra de firewall documentada |
| `auto_update` | Atualização por HTTPS e com assinatura verificada antes de instalar; rollback |

### game
| Fator | Controles |
|---|---|
| `online`* | **Servidor autoritativo**: o servidor decide posição, dano, pontos e itens, nunca o cliente. Validar todo pacote recebido; limite de taxa por jogador; proteção contra DDoS no provedor; criptografia no transporte (TLS/DTLS); autenticação de sessão; plano de manutenção e de desligamento dos servidores |
| `in_app_purchases`* | Validar compra no servidor da loja; saldo de moeda virtual só no servidor; log de transações; regras de loot box conforme a loja e o país |
| `player_chat`* | Filtro de palavras, denúncia, bloqueio e silenciar; logs para moderação; com `minors`, chat restrito ou desligado por padrão |
| `cloud_saves` | Save assinado ou validado no servidor; ranking verificado no servidor; sem dados pessoais no save |
| `competitive` | Anti-trapaça no servidor (detecção de valores impossíveis), reprodução de partidas para análise, banimento com revisão |

### api (OWASP API Security Top 10)
| Fator | Controles |
|---|---|
| (sempre em `api`) | Autenticação padrão definida em ADR (ex.: OAuth 2 / JWT, chave de API); CORS restrito às origens conhecidas; erros sem stack trace nem detalhe interno |
| `public_api` | Autenticação em todo endpoint; autorização por objeto (contra BOLA); limite de taxa; paginação; não expor campos internos |
| `third_party_consumers`* | Chaves por cliente com escopo e rotação; revogação; versão da API; registro de uso por chave |
| `webhooks` | Verificar assinatura e horário; idempotência; fila para não travar |
| `high_volume` | Limites e cotas; cache; teste de carga; alerta de consumo |

### cli
| Fator | Controles |
|---|---|
| `runs_in_production`* | Modo `--dry-run`; log do que foi feito; menor permissão no servidor ou CI; sem prompt interativo em CI |
| `handles_credentials`* | Ler de variável de ambiente ou cofre; nunca aceitar segredo como argumento visível no histórico; nunca imprimir segredo |
| `destructive_ops`* | Confirmação explícita ou flag `--force`; backup ou lixeira antes de apagar; mostrar o que será afetado |
| `untrusted_input` | Validar formato e tamanho; não executar conteúdo; cuidado com caminhos e arquivos compactados (zip slip) |

## Como o agente aplica
1. **`spec`:** gere `NFR-SEC-01…` a partir dos controles mínimos, da trilha e de cada fator em `risk_factors`, citando o fator e a referência OWASP de cada um.
2. **`plan`:** crie `docs/security.md` com o modelo de ameaças (o que proteger, de quem, como) e o checklist acima marcado.
3. **`implement`:** antes de concluir uma tarefa, rode o checklist das partes que ela toca. Na trilha `high`, o papel **Security reviewer** revisa o diff e lista achados com severidade.
4. Achado crítico ou alto bloqueia o merge até ser corrigido ou aceito por escrito pelo humano.
