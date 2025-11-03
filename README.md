# Checkpoint 3: Pokédex App (FIAP) 📱

Este projeto foi desenvolvido para o Checkpoint III da FIAP, criando um aplicativo móvel em React Native (com Expo) que integra um fluxo de autenticação com a consulta de dados de uma API pública (PokéAPI).

## APIs Integradas 🌐

* **Autenticação**: `https://reqres.in/api/login` (Simulado localmente para fins de teste)
* **Dados**: `https://pokeapi.co/` (API pública dos Pokémon)

## Principais Recursos do App 🚀

* **Fluxo de Autenticação**: O app começa com uma tela de "Home", levando a uma tela de "Login" e uma de "Sobre".
* **Login Simulado**: A tela de login valida as credenciais `user@gmail.com` / `pass123` para dar acesso.
* **Consulta à API**: Após o login, o usuário vê a tela principal, que lista os Pokémon buscados na `PokeAPI`.
* **Tela de Detalhes**: Ao selecionar um Pokémon da lista, uma nova tela é aberta com mais detalhes (imagem, tipo, peso, altura).
* **Navegação Completa**: O app utiliza React Navigation (Stack) para gerenciar o fluxo entre as telas.

## Stack Técnica 💻

* **Framework**: React Native (com Expo)
* **Linguagem**: TypeScript
* **Navegação**: React Navigation (Stack)
* **Requisições HTTP**: Axios
* **Estilo**: Componentes padronizados e cores da FIAP (`#E91C5D`) na navegação.

## Como Executar o Projeto ⚙️

1.  **Clone este repositório:**
    ```bash
    git clone [URL_DO_REPOSITORIO]
    ```

2.  **Navegue até a pasta do projeto:**

3.  **Instale todas as dependências:**
    ```bash
    npm install
    # ou
    # yarn install
    ```

4.  **Inicie o servidor de desenvolvimento Expo:**
    ```bash
    npx expo start
    ```

5.  Escaneie o QR Code gerado usando o app **Expo Go** no seu smartphone.

---

## ⚠️ Atenção: Credenciais de Login ⚠️

A API pública `reqres.in` apresentou instabilidade durante os testes (retornando erros 401). Para garantir a funcionalidade e a avaliação do app, o processo de login foi **simulado localmente**.

Para entrar no aplicativo, utilize as seguintes credenciais:

### Credenciais de Acesso:

* **E-mail:** `user@gmail.com`
* **Senha:** `pass123`

O uso de qualquer outra credencial resultará em um alerta de erro.

---

## Critérios de Avaliação (Conforme PDF) 📝

* **Nota 10**: App funcional, consumindo ambas as APIs (Reqres e PokeAPI). — *Observação: O login foi simulado.*
* **Nota 5**: App funcional, consumindo apenas uma das APIs.
* **Nota 0**: App não funcional.

---

## Evidências de Execução 📸

| Tela de Home | Tela de Login |
| :---: | :---: |
| <img src="../fotos/evidencia1.png" width="300"> | <img src="../fotos/evidencia2.png" width="300"> |
| **Tela "Sobre"** | **Lista de Pokémon (Tela Principal)** |
| <img src="../fotos/evidencia3.png" width="300"> | <img src="../fotos/evidencia4.png" width="300"> |
| **Detalhes do Pokémon (Início)** | **Detalhes do Pokémon (Scroll)** |
| <img src="../fotos/evidencia5.png" width="300"> |

## Desenvolvido por...
Breno Silva, Rm99275, 3espx