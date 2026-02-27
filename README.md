# 📝 To-Do List React

Uma aplicação de lista de tarefas moderna e funcional, desenvolvida com **React** para proporcionar uma experiência de gerenciamento de tarefas eficiente e intuitiva. O projeto foca em boas práticas de desenvolvimento front-end, utilizando hooks, animações e persistência de dados.

---

## 🚀 Funcionalidades

-   **Gerenciamento de Tarefas:** Adicione, conclua e remova tarefas com facilidade.
-   **Categorização:** Organize suas tarefas por categorias (Pessoal, Trabalho, Estudos).
-   **Prazos (Deadlines):** Defina datas de entrega para suas tarefas. Tarefas atrasadas recebem um destaque visual automático.
-   **Filtros Inteligentes:** Visualize todas as tarefas, apenas as concluídas ou apenas as pendentes.
-   **Modo Escuro (Dark Mode):** Alternância de tema (claro/escuro) com persistência de preferência.
-   **Confirmação de Exclusão:** Modal de segurança para evitar que tarefas sejam apagadas acidentalmente.
-   **Persistência Local:** Seus dados são salvos no `localStorage` do navegador, garantindo que não se percam ao atualizar a página.
-   **Animações Suaves:** Transições e interações fluidas utilizando a biblioteca Framer Motion.

---

## 🛠️ Tecnologias Utilizadas

-   **[React 19](https://react.dev/):** Biblioteca principal para construção da interface.
-   **[Framer Motion](https://www.framer.com/motion/):** Para animações de entrada, saída e transições de estado.
-   **[CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS):** Estilização personalizada com suporte a temas dinâmicos.
-   **[LocalStorage API](https://developer.mozilla.org/pt-BR/docs/Web/API/Window/localStorage):** Para persistência de dados no lado do cliente.

---

## 📂 Estrutura do Projeto

```text
src/
├── App.js            # Componente principal com a lógica de estado e filtros
├── App.css           # Estilização global e variáveis de tema
├── Header.js         # Cabeçalho com controle de Dark Mode
├── Footer.js         # Rodapé da aplicação
├── ConfirmModal.js   # Componente de modal para confirmação de ações
├── index.js          # Ponto de entrada da aplicação
└── ...               # Arquivos de configuração e testes
```

---

## ⚙️ Como Executar o Projeto

Siga os passos abaixo para rodar a aplicação em sua máquina local:

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/lfaz3245/React-.git
    ```

2.  **Acesse o diretório do projeto:**
    ```bash
    cd React-
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm start
    ```
    A aplicação abrirá automaticamente no endereço `http://localhost:3000`.

---

## 🧪 Scripts Disponíveis

No diretório do projeto, você pode executar:

-   `npm start`: Roda a aplicação em modo de desenvolvimento.
-   `npm run build`: Cria a versão de produção na pasta `build`.
-   `npm test`: Inicia o executor de testes.

---

## 📚 Aprendizados

Este projeto foi fundamental para consolidar conhecimentos em:
-   Manipulação de **Hooks** (`useState`, `useEffect`).
-   Lógica de filtragem e manipulação de arrays em JavaScript.
-   Implementação de temas dinâmicos (Dark Mode) via CSS e React.
-   Criação de interfaces interativas e animadas.
-   Estruturação de componentes reutilizáveis.

---
