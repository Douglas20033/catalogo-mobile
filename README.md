# 📱 Catálogo de Produtos Mobile

Projeto desenvolvido para a disciplina **Mobile Development**, com o objetivo de criar um aplicativo mobile utilizando **React Native** com **Expo**.

O aplicativo simula um pequeno catálogo de produtos, permitindo que o usuário realize login, visualize produtos organizados por categorias e acesse os detalhes de cada item.

---

# 🎯 Objetivo do Projeto

O objetivo deste projeto é aplicar na prática conceitos de desenvolvimento mobile utilizando **React Native**, incluindo:

* criação de telas
* navegação entre páginas
* consumo de API
* organização de componentes
* estruturação de projeto

O aplicativo simula um **catálogo de produtos de moda**, separado por categorias **Masculino** e **Feminino**, permitindo ao usuário visualizar detalhes completos dos produtos.

---

# 🛠 Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando as seguintes tecnologias:

* **React Native**
* **Expo**
* **JavaScript**
* **Axios**
* **Expo Router**

Ferramentas utilizadas no desenvolvimento:

* **VS Code**
* **Node.js**
* **Git**
* **GitHub**

---
# 🌐 API Utilizada

Este projeto utiliza a API pública **DummyJSON** para obter os dados dos produtos.

API: https://dummyjson.com/products

A API fornece informações simuladas de produtos que são utilizadas no aplicativo, como:

- nome do produto
- descrição
- preço
- desconto
- imagem

Esses dados são consumidos no aplicativo através de requisições HTTP utilizando a biblioteca **Axios**.

Exemplo de requisição utilizada no projeto:

```javascript
import axios from "axios";

const response = await axios.get("https://dummyjson.com/products");
setProducts(response.data.products);
---

# 📂 Estrutura do Projeto

A estrutura do projeto foi organizada para facilitar a manutenção e a reutilização de componentes.

```
catalogo-mobile
│
├── app
│   ├── index.js
│   ├── catalog.js
│   └── products.js
│
├── components
│   ├── ProductCard.js
│   └── Loading.js
│
├── assets
│   └── images
│
├── package.json
└── README.md
```

### Descrição das pastas

**app/**
Contém as telas principais da aplicação.

* `index.js` → tela de login
* `catalog.js` → tela de listagem de produtos
* `products.js` → tela de detalhes do produto

**components/**
Contém componentes reutilizáveis da interface.

* `ProductCard.js` → card de exibição dos produtos
* `Loading.js` → indicador de carregamento

**assets/**
Contém imagens e arquivos estáticos utilizados pelo aplicativo.

---

# 🔑 Funcionalidades do Aplicativo

O aplicativo possui as seguintes funcionalidades:

### 🔐 Tela de Login

O usuário precisa informar:

* email
* senha

Foi implementada uma **validação simples**, garantindo que os campos não estejam vazios antes de permitir o acesso ao catálogo.

---

### 🛍 Catálogo de Produtos

Após o login, o usuário é direcionado para a tela de catálogo.

Os produtos são exibidos em **abas separadas**:

* Masculino
* Feminino

Cada produto é exibido em formato de **card**, contendo:

* imagem
* nome
* preço

---

### 📦 Tela de Detalhes do Produto

Ao clicar em um produto, o usuário é direcionado para a tela de detalhes, onde são exibidas informações completas:

* nome do produto
* imagem
* descrição
* preço
* desconto

---

### 🔄 Consumo de API

Os produtos são carregados através de requisições HTTP utilizando **Axios**.

A API utilizada fornece informações como:

* título
* preço
* descrição
* imagem
* desconto

---

# 🚀 Como Executar o Projeto

Siga os passos abaixo para rodar o projeto localmente.

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/Douglas20033/catalogo-mobile
```

---

### 2️⃣ Acessar a pasta do projeto

```bash
cd catalogo-mobile
```

---

### 3️⃣ Instalar as dependências

```bash
npm install
```

---

### 4️⃣ Iniciar o projeto

```bash
npx expo start
```

---

### 5️⃣ Executar o aplicativo

Após iniciar o projeto, você poderá:

* abrir no navegador
* executar em um emulador
* escanear o QR Code utilizando o aplicativo **Expo Go**

---

# 📸 Prints do Aplicativo

### Tela de Login

![pagina_login_mobile_dev](https://github.com/user-attachments/assets/bdfad637-f60c-476d-946b-7f2e57227468)



---

### Tela de Catálogo
![pag_catalogo_fem](https://github.com/user-attachments/assets/e4dd948e-6432-4c16-81e6-c0af6bf0cf0d)

![pag_catalogo_masc](https://github.com/user-attachments/assets/c8ed67a5-b424-4944-b45c-84e26cf4d884)

---

# 📚 Aprendizados

Durante o desenvolvimento deste projeto foram aplicados conceitos importantes como:

* criação de interfaces mobile
* consumo de APIs
* organização de código
* criação de componentes reutilizáveis
* navegação entre telas

Este projeto contribuiu para o desenvolvimento de habilidades práticas em **React Native**.

---

# 👨‍💻 Autor

Projeto desenvolvido por **Douglas** para a disciplina **Mobile Development**.
