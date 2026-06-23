# TaskFlow

Sistema de gerenciamento de tarefas desenvolvido para organização pessoal e acompanhamento de atividades em um quadro Kanban.

## Sobre o Projeto

O TaskFlow é uma aplicação Full Stack que permite criar, organizar e acompanhar tarefas através de um quadro Kanban dividido em três colunas:

- A Fazer
- Fazendo
- Concluído

O sistema conta com autenticação de usuários, gerenciamento individual de tarefas e dashboard com informações gerais sobre produtividade.

## Funcionalidades

- Cadastro e login de usuários
- Autenticação utilizando Clerk
- Criação de tarefas
- Edição de tarefas
- Exclusão de tarefas
- Alteração de status entre colunas
- Definição de prioridades
  - Baixa
  - Média
  - Alta
- Dashboard com estatísticas
- Perfil do usuário
- Interface responsiva
- Tema claro e escuro

## Tecnologias Utilizadas

### Frontend

- React
- Vite
- JavaScript
- CSS
- Axios
- Clerk Authentication
- React Router DOM
- Lucide React

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Maven

### Banco de Dados

- PostgreSQL

## Imagens do Projeto

### Página Inicial

![Página Inicial](screenshots/home.png)

### Cadastro

![Cadastro](screenshots/signup.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Área de Tarefas

![Tarefas](screenshots/tasks.png)

### Sobre

![Sobre](screenshots/about.png)

### Perfil

![Perfil](screenshots/profile.png)

## Como Executar o Projeto

### Pré-requisitos

- Java 17+
- Node.js
- PostgreSQL
- Maven

### Banco de Dados

Crie um banco PostgreSQL chamado:

```sql
taskflow_db
```

### Backend

Acesse a pasta backend:

```bash
cd backend
```

Configure o arquivo:

```properties
application.properties
```

Exemplo:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/taskflow_db
spring.datasource.username=postgres
spring.datasource.password=sua_senha
```

Execute:

```bash
./mvnw spring-boot:run
```

No Windows:

```bash
mvnw.cmd spring-boot:run
```

### Frontend

Acesse a pasta frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` baseado no `.env.example`.

Execute:

```bash
npm run dev
```

## Autor

Adryano de Oliveira Cavalcanti Filho

GitHub:
https://github.com/AdryanoFilho
