# ⚽ Champions League API

API REST desenvolvida com Node.js, Express.js e TypeScript para gerenciamento de jogadores e clubes inspirados na UEFA Champions League.

## 📌 Sobre o projeto

Este projeto foi criado com o objetivo de praticar conceitos de desenvolvimento back-end utilizando:

* Node.js
* Express.js
* TypeScript
* Rotas REST
* Manipulação de dados
* JSON

A aplicação permite realizar operações de CRUD em jogadores e consultar clubes cadastrados.

---

# 🚀 Tecnologias utilizadas

* Node.js
* Express.js
* TypeScript
* Cors

---

# 📂 Estrutura do projeto

```bash
src/
 ├── controllers/
 ├── data/
 ├── models/
 ├── repositories/
 ├── routes.ts
 ├── app.ts
 └── server.ts
```

---

# ⚙️ Funcionalidades

## 👤 Jogadores

* Listar todos os jogadores
* Buscar jogador por ID
* Adicionar novo jogador
* Atualizar jogador
* Remover jogador

## 🏆 Clubes

* Listar clubes cadastrados

---

# 📡 Rotas da API

## Players

### Buscar todos os jogadores

```http
GET /api/players
```

### Buscar jogador por ID

```http
GET /api/players/:id
```

### Criar jogador

```http
POST /api/players
```

### Atualizar jogador

```http
PATCH /api/players/:id
```

### Deletar jogador

```http
DELETE /api/players/:id
```

---

## Clubs

### Buscar clubes

```http
GET /api/clubs
```

---

# ▶️ Como executar o projeto

## 1. Clone o repositório

```bash
git clone https://github.com/LeoneGB/api-champions-league
```

## 2. Acesse a pasta

```bash
cd projeto-champions-league
```

## 3. Instale as dependências

```bash
npm install
```

## 4. Configure o arquivo .env

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
```

## 5. Execute o servidor

```bash
npm run start:dev
```

Ou em modo watch:

```bash
npm run start:dev:watch
```

---

# 💻 Exemplo de resposta da API

```json
{
  "id": 1,
  "name": "Lionel Messi",
  "club": "Inter Miami",
  "nationality": "Argentina",
  "position": "Forward",
  "statistics": {
    "Overall": 93,
    "Pace": 85,
    "Shooting": 94,
    "Passing": 91,
    "Dribbling": 95,
    "Defending": 38,
    "Physical": 65
  }
}
```
---
