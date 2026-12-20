# Armazena Senhas

Protótipo de uma aplicação Angular para cadastrar e visualizar credenciais. O projeto está em desenvolvimento e, por enquanto, mantém os dados somente na memória da aplicação.

## Funcionalidades atuais

- Cabeçalho com botão para abrir o diálogo de cadastro.
- Diálogo nativo do navegador (`<dialog>`) para cadastrar uma credencial.
- Formulário reativo com os campos secretaria, setor, e-mail e senha.
- Validação de campos obrigatórios e do formato do e-mail.
- Lista de credenciais na tela; a senha não é exibida nos cartões.
- Fechamento do diálogo pelo botão **Fechar** ou pela tecla `Esc`.

Quando o formulário é válido, a credencial é enviada ao componente principal, adicionada à lista em memória e o diálogo é fechado. A lista é perdida ao atualizar ou fechar a página: ainda não há banco de dados, API ou armazenamento persistente.

## Como o código está organizado

```text
src/app/
├── app.ts                         # Mantém a lista de credenciais em uma signal
├── app.html                       # Renderiza a lista e conecta os componentes
└── components/
    ├── button-create/             # Botão reutilizável e evento de clique
    ├── header/                    # Cabeçalho e evento para abrir o diálogo
    └── dialog/                    # Formulário, validação e eventos de salvar/fechar
```

Fluxo de abertura:

```text
Clique no botão → evento do ButtonCreate → Header → App → Dialog.open()
```

Fluxo de cadastro:

```text
Formulário válido → evento "saved" → lista do App → cartão renderizado na tela
```

## Tecnologias

- Angular 22 e TypeScript
- Reactive Forms (`ReactiveFormsModule`)
- Signals para manter a lista em memória
- Tailwind CSS para estilos
- Vitest para testes

## Executar localmente

Requisitos: Node.js e npm instalados.

```bash
npm install
npm start
```

Abra `http://localhost:4200/`. O servidor de desenvolvimento atualiza a aplicação quando os arquivos são alterados.

## Comandos disponíveis

| Comando | Uso |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm run build` | Compila a aplicação para produção |
| `npm test` | Executa os testes |
| `npm run watch` | Recompila continuamente em modo de desenvolvimento |
| `npx ng generate component components/nome` | Gera um novo componente |

## Próximas implementações

Sugestão de ordem para evoluir o protótipo:

1. **Mensagens de validação:** exibir junto aos campos quando são obrigatórios ou quando o e-mail é inválido.
2. **Experiência do diálogo:** melhorar o foco do teclado, incluir mensagens acessíveis e testar o layout em telas pequenas.
3. **Ações sobre credenciais:** editar, excluir, pesquisar e filtrar registros.
4. **Persistência:** definir uma API e um banco de dados para que os dados sobrevivam ao recarregamento.
5. **Autenticação e proteção de dados:** planejar o gerenciamento de chaves e a criptografia antes de armazenar credenciais reais.
6. **Testes:** cobrir validação do formulário, abertura/fechamento do diálogo e inclusão de itens na lista.

## Segurança e limitações

Este protótipo **não deve ser usado para guardar senhas reais**. Embora a senha não apareça no cartão, ela ainda existe em memória no estado da aplicação. Os dados não são criptografados nem persistidos. Não registre senhas no console e não as armazene em texto puro no `localStorage`.

## Documentação

- [Angular](https://angular.dev/)
- [Angular Reactive Forms](https://angular.dev/guide/forms/reactive-forms)
- [Angular Signals](https://angular.dev/guide/signals)
- [Angular CLI](https://angular.dev/tools/cli)
