# 💳 Banco Faculdade

Projeto acadêmico de um **sistema bancário simples** com cadastro, login, consulta de saldo, depósito e saque, usando **Node.js**, **Express**, **PostgreSQL (Neon)**, **HTML**, **CSS** e **JavaScript**.

---

## ✨ Funcionalidades

- Criar conta
- Fazer login
- Consultar saldo
- Realizar depósito
- Realizar saque
- Integração com banco de dados PostgreSQL (Neon)

---

## 🛠️ Tecnologias utilizadas

- **Node.js**
- **Express**
- **PostgreSQL / Neon**
- **HTML5**
- **CSS3**
- **JavaScript**
- **dotenv**
- **cors**
- **pg**

---

## 📁 Estrutura do projeto

```bash
Banco-faculdade-main/
├── public/
│   ├── app.js
│   ├── index.html
│   ├── login.css
│   ├── login.html
│   ├── signup.html
│   ├── style.css
│   └── validation.js
├── db.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── .gitattributes
```

## 🚀 Interface do Sistema

<table align="center">
<tr>
<td align="center">
<img src="Captura de tela 2026-04-03 135404.png" width="250"/>
<br/>
<b>🔐 Login</b>
</td>

<td align="center">
<img src="Captura de tela 2026-04-03 135417.png" width="250"/>
<br/>
<b>📝 Cadastro</b>
</td>
</tr>
</table>

---

---

## ▶️ Como rodar o projeto

### 1. Clone o repositório

```bash
https://github.com/juniordevti/Academico-BancoNeon.git
```

### 2. Entre na pasta do projeto

```bash
cd https://github.com/juniordevti/Academico-BancoNeon.git
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Crie o arquivo `.env`

Na raiz do projeto, crie um arquivo chamado `.env` com este conteúdo:

```env
DATABASE_URL=sua_url_do_postgresql_aqui
PORT=3000
```

> O projeto aceita `DATABASE_URL` e também `NEON_DATABASE_URL`.

### 5. Crie a tabela no banco de dados

Execute este SQL no PostgreSQL/Neon:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    cpf VARCHAR(14) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(100) NOT NULL,
    balance NUMERIC(10,2) DEFAULT 0.00
);
```

### 6. Inicie o servidor

```bash
npm start
```

### 7. Acesse no navegador

```bash
http://localhost:3000
```

---

## 🔌 Rotas da API

### Criar conta

```http
POST /api/signup
```

### Fazer login

```http
POST /api/login
```

### Buscar saldo

```http
GET /api/balance/:cpf
```

### Depositar

```http
POST /api/deposit
```

### Sacar

```http
POST /api/withdraw
```

---

## 🧪 Exemplo de JSON

### Cadastro

```json
{
  "name": "João Silva",
  "cpf": "123.456.789-00",
  "phone": "(62) 99999-9999",
  "password": "123456"
}
```

### Login

```json
{
  "cpf": "123.456.789-00",
  "password": "123456"
}
```

### Depósito / Saque

```json
{
  "cpf": "123.456.789-00",
  "amount": 100
}
```

---

## ⚠️ Observações importantes

- Este projeto é **acadêmico/educacional**.
- As senhas estão sendo armazenadas **sem criptografia**, então não é indicado para uso real em produção.
- O ideal, em uma versão mais profissional, seria usar:
  - **bcrypt** para senha
  - **JWT** para autenticação
  - validações mais fortes no backend
  - organização por pastas (`routes`, `controllers`, `models`)

---

## 🚀 Melhorias futuras

- Criptografia de senhas
- Área logada com sessão/autenticação
- Histórico de transações
- Transferência entre contas
- Layout mais moderno e responsivo
- Dashboard com extrato

---

## 👨‍💻 Autor

- Desenvolvido por: **victor / Victor Carlos De Carvalho Souza (Backend)** 🚀
- Desenvolvido por: **Júnior / Valdernandes Pereira da Silva Júnior (Frontend)** 🚀

## 👤 Links / Autor Fonte Letícia Brandão Couto:

```md
[![LinkedIn](linkedin.com/in/letícia-brandão-couto-311353313)]
```

## 👤 Links / Autor Programador Victor:

```md
[![LinkedIn](https://www.linkedin.com/in/victor-carlos-de-carvalho-souza-11979b136/)]
[![GitHub](https://github.com/Foxwordss)]
```

---

## 👤 Links / Autor Programador Júnior:

```md
[![LinkedIn](www.linkedin.com/in/junior-dev-624840243)]
[![GitHub](https://github.com/juniordevti)]
```

---

## 📌 Status

🚀 Projeto ativo e funcional  
🎓 Desenvolvido como parte de estudo em Análise e Desenvolvimento de Sistemas  
🎤 Apresentado em evento acadêmico

✨ Próximos passos:

- Melhorar interface (UI/UX)
- Implementar novas funcionalidades
- Evoluir arquitetura do projeto

---

<p align="center">
  <img src="https://media.giphy.com/media/ZVik7pBtu9dNS/giphy.gif" width="150">
</p>

<p align="center">
  🚀 Código, café e evolução constante  
  <br>
  💻 Nunca pare de aprender
</p>

---

## 🤝 Conecte-se comigo

<p align="center">
  <a href="www.linkedin.com/in/junior-dev-624840243">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/>
  </a>
  <a href="https://github.com/juniordevti">
    <img src="https://img.shields.io/badge/GitHub-020617?style=for-the-badge&logo=github&logoColor=white"/>
  </a>
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:020617,100:22c55e&height=120&section=footer"/>
</p>
