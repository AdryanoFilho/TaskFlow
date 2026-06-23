import {
  CheckCircle2,
  Clock3,
  ListTodo,
  TrendingUp,
  Activity,
  BarChart3,
  AlertTriangle,
  Target
} from 'lucide-react'

function Dashboard({ tasks }) {
  const total = tasks.length
  const todo = tasks.filter(task => task.status === 'A Fazer').length
  const doing = tasks.filter(task => task.status === 'Fazendo').length
  const done = tasks.filter(task => task.status === 'Concluído').length
  const highPriority = tasks.filter(task => task.priority === 'Alta').length

  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0

  const recentTasks = tasks.slice(-4).reverse()

  const highPriorityTasks = tasks
    .filter(task => task.priority === 'Alta' && task.status !== 'Concluído')
    .slice(0, 3)

  const recommendedTask =
    tasks.find(task => task.priority === 'Alta' && task.status !== 'Concluído') ||
    tasks.find(task => task.status === 'Fazendo') ||
    tasks.find(task => task.status === 'A Fazer')

  const dashboardMessage =
    total === 0
      ? 'Você ainda não possui tarefas cadastradas.'
      : completionRate >= 70
        ? 'Ótimo progresso. Continue finalizando suas tarefas pendentes.'
        : completionRate >= 40
          ? 'Você está avançando bem. Foque nas tarefas em andamento.'
          : 'Seu progresso ainda está baixo. Comece pelas tarefas de maior prioridade.'

  return (
    <main className="dashboard-page">
      <section className="dashboard-top">
        <div>
          <span className="tag tag-dot">Dashboard inteligente</span>
          <h1>Visão geral das tarefas</h1>
          <p>{dashboardMessage}</p>
        </div>
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <ListTodo size={22} />
          </div>
          <span>Total de tarefas</span>
          <strong>{total}</strong>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Clock3 size={22} />
          </div>
          <span>Pendentes</span>
          <strong>{todo}</strong>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Activity size={22} />
          </div>
          <span>Em andamento</span>
          <strong>{doing}</strong>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <CheckCircle2 size={22} />
          </div>
          <span>Concluídas</span>
          <strong>{done}</strong>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h2>Progresso geral</h2>
              <p>Taxa de conclusão das tarefas cadastradas.</p>
            </div>
            <TrendingUp size={22} />
          </div>

          <div className="progress-number">{completionRate}%</div>

          <div className="progress-track">
            <div
              className="progress-value"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        <div className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h2>Resumo por status</h2>
              <p>Distribuição atual do seu quadro.</p>
            </div>
            <BarChart3 size={22} />
          </div>

          <div className="status-list">
            <div>
              <span>A fazer</span>
              <strong>{todo}</strong>
            </div>

            <div>
              <span>Fazendo</span>
              <strong>{doing}</strong>
            </div>

            <div>
              <span>Concluídas</span>
              <strong>{done}</strong>
            </div>

            <div>
              <span>Alta prioridade</span>
              <strong>{highPriority}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h2>Próxima tarefa recomendada</h2>
              <p>Baseada em prioridade e andamento.</p>
            </div>
            <Target size={22} />
          </div>

          {recommendedTask ? (
            <div className="recommended-task">
              <span
                className={`priority ${recommendedTask.priority
                  .toLowerCase()
                  .normalize('NFD')
                  .replace(/[\u0300-\u036f]/g, '')}`}
              >
                {recommendedTask.priority}
              </span>

              <h3>{recommendedTask.title}</h3>

              <p>
                {recommendedTask.description ||
                  'Sem descrição adicionada.'}
              </p>

              <small>Status: {recommendedTask.status}</small>
            </div>
          ) : (
            <p className="empty-message">
              Nenhuma tarefa disponível para recomendar.
            </p>
          )}
        </div>

        <div className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h2>Atenção</h2>
              <p>Tarefas importantes ainda não concluídas.</p>
            </div>
            <AlertTriangle size={22} />
          </div>

          {highPriorityTasks.length === 0 ? (
            <p className="empty-message">
              Nenhuma tarefa de alta prioridade pendente.
            </p>
          ) : (
            <div className="priority-task-list">
              {highPriorityTasks.map(task => (
                <div className="priority-task-item" key={task.id}>
                  <strong>{task.title}</strong>
                  <span>{task.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="dashboard-panel recent-panel">
        <div className="panel-header">
          <div>
            <h2>Tarefas recentes</h2>
            <p>Últimas tarefas adicionadas ao sistema.</p>
          </div>
        </div>

        {recentTasks.length === 0 ? (
          <p className="empty-message">Nenhuma tarefa cadastrada ainda.</p>
        ) : (
          <div className="recent-tasks">
            {recentTasks.map(task => (
              <div className="recent-task" key={task.id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description || 'Sem descrição'}</p>
                </div>

                <span
                  className={`priority ${task.priority
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')}`}
                >
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Dashboard