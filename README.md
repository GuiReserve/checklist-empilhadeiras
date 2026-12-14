# Checklist Digital de Empilhadeiras — GF Logística / Expedição

Versão digital do formulário **F-GF-068 – Check-list Empilhadeira**.

- **Checklist (operador, celular):** `https://guireserve.github.io/checklist-empilhadeiras/?e=CODIGO`
  aberto pelo QR Code colado em cada empilhadeira.
- **Painel de controle (responsável):** `https://guireserve.github.io/checklist-empilhadeiras/painel.html`
  com login, visão geral, planilha por empilhadeira, exportação para Excel e impressão dos QR Codes.

## Frota

| Código | Marca | Capacidade | Propriedade |
|---|---|---|---|
| E825 | Hangcha | 10 t | Alugada |
| E854 | Hangcha | 3,5 t | Alugada |
| E841 | Hangcha | 3,5 t | Alugada |
| E842 | Hangcha | 3,8 t | Alugada |
| E803 | Hangcha | 7 t | Alugada |
| CLARK70L | Clark 70L | 7 t | Própria |
| HYUNDAI45L | Hyundai 45L | 4,5 t | Própria |

## Regras de status

- **Liberada**: todos os itens S ou "Máquina não possui".
- **Liberada c/ pendência**: algum N ou P em item não crítico.
- **Bloqueada (não operar)**: N em item crítico: 01, 04, 07, 09, 10, 11, 12, 13, 18, 19. (Itens 16, 20 e 24 foram retirados do checklist em 07/12/2026.)

O status é recalculado no banco (Supabase), não só no celular.

## Dados

Supabase (projeto `mapa-gf`): tabelas `emp_empilhadeiras` e `emp_checklists`.
Operadores só conseguem **enviar** checklists; a leitura é feita apenas pelo painel, com login próprio (`emp_login`).
Para incluir uma empilhadeira nova, insira uma linha em `emp_empilhadeiras` e gere o QR pelo painel.

---
Desenvolvido por **Guilherme Torres**.

## Verificação em duas etapas (painel)

O painel exige senha + código de 6 números de um aplicativo autenticador (Google Authenticator ou Microsoft Authenticator).
No primeiro acesso de cada usuário, o painel mostra um QR Code para cadastrar o aplicativo.
Se o responsável perder o celular, o autenticador dele precisa ser zerado no banco (`emp_priv.gestores`: `totp_ativo = false`, `totp_segredo = null`); no próximo login ele cadastra de novo.
