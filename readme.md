# 🚀 API REST - Simulação de Arquitetura AWS

Este projeto é uma API REST desenvolvida em Node.js com o objetivo de simular uma arquitetura básica utilizando serviços da AWS.

---

## 🧠 Conceitos aplicados

O projeto foi desenvolvido simulando os seguintes serviços:

* **Amazon EC2** → Servidor Node.js rodando localmente
* **Amazon S3** → Armazenamento de arquivos (pasta `/uploads`)
* **Amazon RDS** → Persistência de dados com arquivo JSON

---

## 🛠️ Tecnologias utilizadas

* Node.js
* Express
* JavaScript

---

## 📂 Estrutura do projeto

backend/
│── uploads/ # Armazenamento de imagens
│── usuarios.json # Simulação de banco de dados
│── index.js # Arquivo principal da API
│── package.json

---

## ⚙️ Como rodar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/seu-repo.git
```

2. Acesse a pasta:

```bash
cd backend
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor:

```bash
node index.js
```

Servidor rodando em:

```
http://localhost:3000
```

---

## 📡 Rotas da API

### 🔹 Listar usuários

GET /usuarios

### 🔹 Buscar usuário por ID

GET /usuarios/:id

### 🔹 Criar usuário

POST /usuarios

Exemplo JSON:

```json
{
  "nome": "Mateus"
}
```

---

## 📸 Upload de arquivos

As imagens devem ser adicionadas manualmente na pasta:

```
backend/uploads
```

E podem ser acessadas via navegador:

```
http://localhost:3000/uploads/foto.jpg
```

---

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido com foco em aprendizado, simulando uma arquitetura baseada em serviços da AWS para demonstrar conhecimentos iniciais em:

* Desenvolvimento de APIs REST
* Organização de backend
* Conceitos de computação em nuvem

---

## 👨‍💻 Autor

Mateus Leite
Estudante de Sistemas de Informação | Foco em Back-end e Cloud
