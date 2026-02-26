# RI3 

### Descrição da RI3:
Este projeto foi desenvolvido para aprofundar os conhecimentos em **JavaScript**, focando especificamente em **Encapsulamento** e **Privacidade de Dados**. O objetivo principal é construir uma estrutura robusta para gerenciar Empresas e Clientes, garantindo que informações sensíveis não sejam alteradas indevidamente.

### Objetivo:

#### Parte 1: 
* **Encapsulamento Estrito:** Implementação de atributos privados (`#cpf` e `#cnpj`) que garantem a integridade dos dados identificadores, impedindo modificações após a criação do objeto.
* **Getters e Setters:** Desenvolvimento de métodos de acesso para manipulação segura das propriedades.
* **Formatação de Strings:** Criação de métodos para recuperação de dados em **CAIXA ALTA** e **caixa baixa**.
* **Composição de Objetos:** Integração entre as classes `Empresa`, `Cliente`, `Telefone` e `Endereco`.

#### Parte 2: Testes e Instanciação
* **Criação de Massa de Dados:** Instanciação de uma empresa com endereço e contatos próprios.
* **Gerenciamento de Conjuntos:** Cadastro de 5 clientes distintos, cada um vinculado a seu próprio endereço e lista de telefones, armazenados dentro do conjunto de clientes da empresa.

#### Parte 3: Saída e Relatórios
* **Gerador de Descrição:** Implementação de um sistema de saída formatada que detalha as informações da empresa e percorre a lista de clientes para exibir seus respectivos dados e contatos.



### Tecnologias:
* **Linguagem:** JavaScript.
* **Ambiente:** Node.js.
* **Versionamento:** Git & GitHub.

---

### 🚀 Como rodar o projeto

Para clonar e executar este sistema em seu ambiente local, siga os passos:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/isabellymarinho20/RI3.git

2.  **Acesse a pasta do projeto:**
    ```bash
    cd RI3
    ```

3.  **Execute o script:**
    Rode o arquivo principal da atividade usando o Node:
    ```bash
    node ri3.js
    ```
