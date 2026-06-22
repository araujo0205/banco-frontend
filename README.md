# 🏦 Banco Frontend

Frontend da aplicação de gerenciamento bancário desenvolvido com Vue 3, TypeScript e Vite.

## Descrição do Projeto

Sistema web para operações bancárias, incluindo depósitos, saques e consulta de transações. A aplicação utiliza Vue 3 como framework principal, Vite como bundler, shadcn-vue para elementos gráficos e Tailwind CSS para estilização. O frontend se comunica com uma API Laravel/PHP através de requisições HTTP autenticadas.

## Imagens

Capturas de tela da aplicação:

![Dashboard](githubimages/dashboard.png)

![Transactions](githubimages/transactions.png)


## 🌐 Deploy Público

A aplicação está disponível em produção em: https://banco.david.tec.br

### Usuário para teste

- E-mail: `david.souza@example.com`
- Senha: `password`

## Informações técnicas

- Vue 3 + Composition API
- Vite
- Tailwind CSS + shadcn-vue
- Pinia
- Axios
- Vee-Validate

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- Node.js: versão 24.0.0 ou superior
- npm: versão 10.0.0 ou superior (incluso com Node.js)
- Backend Laravel: API disponível em https://api.banco.david.tec.br ou rodando localmente em http://localhost:8000

> Nota: Consulte o repositório [do backend](https://github.com/araujo0205/banco-backend) para instruções de instalação da API Laravel.

## Instalar dependências

```bash
npm install
```

## Configuração

### Configurar variáveis de ambiente (.env)

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env  
```
#### Explicação das variáveis:
- `VITE_BACKEND_URL`: URL base da API do backend Laravel


## Como Iniciar o Servidor

### Iniciar o Frontend

```bash
npm run dev
```

A aplicação estará disponível em: http://localhost:5173