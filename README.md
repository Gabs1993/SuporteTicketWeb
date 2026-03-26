🎫 Support Ticket System
📌 Visão Geral

Esta aplicação foi desenvolvida como parte de um desafio técnico com o objetivo de implementar um sistema de gerenciamento de chamados (tickets).

O sistema permite:

Criar tickets
Editar tickets
Deletar tickets
Alterar o status via drag-and-drop
Visualizar tickets organizados em colunas (Kanban)

🧠 Arquitetura

O projeto é dividido em duas partes:

🔹 Backend
ASP.NET Core (.NET 8)
Arquitetura em camadas (Application, Domain, Infra)
Entity Framework Core
SQL Server
Docker


🔹 Frontend
React (Vite)
Material UI
Axios
DnD Kit (drag-and-drop)


🚀 Funcionalidades
✔️ Gestão de Tickets
Criar novo ticket
Editar título e descrição
Remover ticket
✔️ Workflow (Kanban)
Colunas:
Aberto
Em andamento
Concluído
Movimentação via drag-and-drop


✔️ Regras de Negócio
Não é possível alterar tickets concluídos
Não é permitido regredir status
Validação de campos obrigatórios (ex: título)


✔️ Feedback ao Usuário
Mensagens de sucesso (Snackbar)
Mensagens de erro vindas da API
Exibição de validações do backend


🐳 Executando com Docker
Pré-requisitos
Docker
Docker Compose
Subir o ambiente
docker compose up --build
Acessos
API: http://localhost:5000
Swagger: http://localhost:5000/swagger


💻 Executando o Frontend
Instalar dependências
npm install
Rodar aplicação
npm run dev


⚠️ Tratamento de Erros
O backend possui middleware global de exceções que retorna respostas padronizadas.
O frontend trata dois formatos:

✔️ Erro customizado
{
  "message": "Erro específico"
}
✔️ Erro de validação (ASP.NET)
{
  "errors": {
    "Titulo": ["O título é obrigatório."]
  }
}

Ambos são exibidos ao usuário.

🧪 Principais Endpoints
Método	Rota	Descrição
GET	/tickets	Listar tickets
GET	/tickets/{id}	Buscar por ID
POST	/tickets	Criar ticket
PUT	/tickets/{id}	Atualizar ticket
PUT	/tickets/{id}/status	Atualizar status
DELETE	/tickets/{id}	Remover ticket


📈 Melhorias Futuras
Autenticação e autorização
Filtros e busca de tickets
Paginação no frontend (foi implementado no back-end)

obs: foi deixado a rota comentado no arquivo API pois uma rota é a local e a outra é a rota do docker! 

🧑‍💻 Considerações

Durante o desenvolvimento, foram priorizados:

Simplicidade
Clareza de código
Separação de responsabilidades
Experiência do usuário

Algumas decisões foram tomadas visando otimizar o tempo de entrega, mantendo a qualidade e organização do projeto.

📎 Autor

Gabriel Conceição dos Santos