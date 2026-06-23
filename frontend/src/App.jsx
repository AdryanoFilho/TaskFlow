import { SignInButton, SignUpButton, useUser, useAuth } from '@clerk/clerk-react'
import Navbar from './components/NavBar'
import './App.css'
import heroImage from './assets/taskflow-hero.png'
import { useEffect, useState } from 'react'
import Profile from './pages/Profile'
import Dashboard from './pages/Dashboard'
import { Pencil, Trash2, GripVertical } from 'lucide-react'
import axios from 'axios'

function App() {
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [page, setPage] = useState(localStorage.getItem('page') || 'home')
  const [tasks, setTasks] = useState([])
  const [loadingTasks, setLoadingTasks] = useState(false)
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'Média',
    status: 'A Fazer'
  })

  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')

  const { isSignedIn, user } = useUser()
  const { getToken } = useAuth()
  const API_URL = 'http://localhost:8080/tasks'

  useEffect(() => {
    localStorage.setItem('page', page)
  }, [page])

  async function loadTasks() {
    if (!isSignedIn || !user) return

    try {
      setLoadingTasks(true)

      const token = await getToken()

      const response = await axios.get(`${API_URL}?clerkUserId=${user.id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setTasks(response.data)
    } catch (error) {
      console.error('Erro ao carregar tarefas:', error)
    } finally {
      setLoadingTasks(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [isSignedIn, user])

  useEffect(() => {
  document.body.classList.toggle('dark-theme', theme === 'dark')
  localStorage.setItem('theme', theme)
}, [theme])

  async function saveEditedTask() {
    if (!editingTask) return

    const updatedTask = {
      ...editingTask,
      title: editTitle,
      description: editDescription
    }

    try {
      const token = await getToken()

      const response = await axios.put(
        `${API_URL}/${editingTask.id}`,
        updatedTask,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setTasks(
        tasks.map(task =>
          task.id === editingTask.id ? response.data : task
        )
      )

      setShowEditModal(false)
      setEditingTask(null)
    } catch (error) {
      console.error('Erro ao editar tarefa:', error)
    }
  }

  function handleEditTask(task) {
    setEditingTask(task)
    setEditTitle(task.title)
    setEditDescription(task.description)
    setShowEditModal(true)
  }

  async function addTask(e) {
    e.preventDefault()

    if (!newTask.title.trim()) {
      return
    }

    try {
      const token = await getToken()

const taskToSend = {
  ...newTask,
   clerkUserId: user.id,
  priority: newTask.priority
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
}

const response = await axios.post(API_URL, taskToSend, {
  headers: {
    Authorization: `Bearer ${token}`
  }
})

      setTasks([...tasks, response.data])

      setNewTask({
        title: '',
        description: '',
        priority: 'Média',
        status: 'A Fazer'
      })
    } catch (error) {
      console.error('Erro ao criar tarefa:', error)
    }
  }

  async function deleteTask(id) {
    try {
      const token = await getToken()

      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setTasks(tasks.filter((task) => task.id !== id))
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error)
    }
  }

  async function handleDrop(e, newStatus) {
    e.preventDefault()

    const taskId = Number(e.dataTransfer.getData('taskId'))

    const taskToUpdate = tasks.find(
      task => task.id === taskId
    )

    if (!taskToUpdate) return

    const updatedTask = {
      ...taskToUpdate,
      status: newStatus
    }

    try {
      const token = await getToken()

      const response = await axios.put(
        `${API_URL}/${taskId}`,
        updatedTask,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setTasks(
        tasks.map(task =>
          task.id === taskId ? response.data : task
        )
      )
    } catch (error) {
      console.error('Erro ao mover tarefa:', error)
    }
  }

  if (page === 'about') {
    return (
      <div className="app">
        <Navbar setPage={setPage} theme={theme} setTheme={setTheme} />

        <main className="about-page">
          <h2 className="about-logo">TaskFlow</h2>

          <h1>Organize sua produtividade com simplicidade</h1>

          <div className="about-description">
            <p>
              O TaskFlow é uma plataforma moderna de gerenciamento de tarefas desenvolvida
              para ajudar pessoas e equipes a organizarem suas atividades de forma simples,
              visual e eficiente.
            </p>

            <p>
              Inspirado em ferramentas como Trello e Notion, o sistema utiliza a metodologia
              Kanban para permitir que os usuários acompanhem o andamento de suas tarefas em
              tempo real, desde o planejamento até a conclusão.
            </p>

            <p>
              Além disso, o TaskFlow oferece recursos como criação de tarefas, definição de
              prioridades, dashboard com estatísticas, autenticação segura de usuários e
              modo visitante.
            </p>

            <p>
              O projeto foi desenvolvido utilizando React no frontend, Spring Boot no backend,
              autenticação com Clerk e PostgreSQL como banco de dados, proporcionando uma
              experiência completa para aumentar a produtividade e manter projetos sempre
              organizados.
            </p>
          </div>

          <section className="about-grid">
            <div className="about-card">
              <h3>📖 Explicação do TaskFlow</h3>
              <p>
                O sistema permite criar, visualizar, mover e excluir tarefas em
                um ambiente organizado. Ele possui autenticação para usuários que
                desejam acessar sua conta.
              </p>
            </div>

            <div className="about-card">
              <h3>⚙️ Funcionalidades</h3>
              <p>
                O TaskFlow conta com criação de tarefas, organização em Kanban,
                prioridades, dashboard com estatísticas, login, cadastro e
                movimentação de tarefas entre colunas.
              </p>
            </div>

            <div className="about-card">
              <h3>🎯 Objetivo do Projeto</h3>
              <p>
                O objetivo do projeto é demonstrar uma aplicação full stack com
                frontend em React, backend em Spring Boot, autenticação com Clerk e
                banco de dados PostgreSQL.
              </p>
            </div>
          </section>
        </main>

        <footer className="footer">
          <h3>TaskFlow</h3>
          <p>Sistema moderno de gerenciamento de tarefas inspirado em Trello e Notion.</p>
          <p>Desenvolvido com React • Spring Boot • Clerk • PostgreSQL</p>
          <small>© 2026 TaskFlow. Todos os direitos reservados.</small>
        </footer>
      </div>
    )
  }

  if (page === 'profile') {
    return (
      <>
        <Navbar setPage={setPage} theme={theme} setTheme={setTheme} />
        <Profile tasks={tasks} />
      </>
    )
  }

  if (page === 'dashboard') {
    return (
      <>
        <Navbar setPage={setPage} theme={theme} setTheme={setTheme} />
        <Dashboard tasks={tasks} />
      </>
    )
  }

  if (isSignedIn) {
    const columns = ['A Fazer', 'Fazendo', 'Concluído']

    return (
      <div className="app">
        <Navbar setPage={setPage} theme={theme} setTheme={setTheme} />

        <main className="kanban-page" id="tarefas">
          <div className="kanban-header">
            <div>
              <span className="tag">Área de tarefas</span>
              <h1>Gerenciamento de tarefas</h1>
              <p>Crie, organize e acompanhe suas tarefas em um quadro Kanban.</p>
            </div>
          </div>

          <form className="task-form" onSubmit={addTask}>
            <input
              type="text"
              placeholder="Título da tarefa"
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Descrição"
              value={newTask.description}
              onChange={(e) =>
                setNewTask({ ...newTask, description: e.target.value })
              }
            />

            <div className="priority-selector">
              {['Baixa', 'Média', 'Alta'].map(option => (
                <button
                  type="button"
                  key={option}
                  className={`priority-option ${newTask.priority === option ? 'active' : ''} ${option.toLowerCase().replace('é', 'e')}`}
                  onClick={() => setNewTask({ ...newTask, priority: option })}
                >
                  {option}
                </button>
              ))}
            </div>

            <button type="submit">Adicionar tarefa</button>
          </form>

          {loadingTasks ? (
            <p className="empty-message">Carregando tarefas...</p>
          ) : (
            <section className="kanban-board">
              {columns.map((column) => {
                const columnTasks = tasks.filter(
                  (task) => task.status === column
                )

                return (
                  <div
                    className="kanban-column"
                    key={column}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => handleDrop(e, column)}
                  >
                    <h3>
                      {column} <span>{columnTasks.length}</span>
                    </h3>

                    {columnTasks.length === 0 && (
                      <div className="empty-column">
                      <p>Ainda não há tarefas...</p>
                      </div>
                    )}

                    {columnTasks.map((task) => (
                      <div
                        className={`task-card task-card-${task.priority
                          .toLowerCase()
                          .normalize('NFD')
                          .replace(/[\u0300-\u036f]/g, '')}`}
                        key={task.id}
                        draggable
                        onDragStart={(e) =>
                          e.dataTransfer.setData('taskId', task.id)
                        }
                      >
                        <div className="task-card-header">
                          <GripVertical
                            size={18}
                            className="drag-icon"
                          />

                          <span
                            className={`priority ${task.priority
                              .toLowerCase()
                              .normalize('NFD')
                              .replace(/[\u0300-\u036f]/g, '')}`}
                          >
                            {task.priority}
                          </span>
                        </div>

                        <div className="task-content">
                          <h4>{task.title}</h4>

                          <p>
                            {task.description ||
                              'Sem descrição adicionada.'}
                          </p>
                        </div>

                        <div className="task-footer">
                          <span className="task-status">
                            {task.status}
                          </span>

                          <div className="task-actions">
                            <button
                              className="edit-task-btn"
                              onClick={() => handleEditTask(task)}
                              type="button"
                            >
                              <Pencil size={15} />
                              Editar
                            </button>

                            <button
                              className="delete-task-btn"
                              onClick={() => deleteTask(task.id)}
                              type="button"
                            >
                              <Trash2 size={15} />
                              Excluir
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              })}
            </section>
          )}
        </main>

        {showEditModal && (
          <div className="modal-overlay">
            <div className="login-card edit-modal-card">
              <button
                className="close-button"
                onClick={() => setShowEditModal(false)}
              >
                ×
              </button>

              <h1>Editar tarefa</h1>
              <p>Altere as informações da tarefa selecionada.</p>

              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Título da tarefa"
              />

              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Descrição da tarefa"
              />

              <button
                type="button"
                className="save-edit-btn"
                onClick={saveEditedTask}
              >
                Salvar alterações
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="app">
      <Navbar setPage={setPage} theme={theme} setTheme={setTheme} />

      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="tag">Organização simples e eficiente</span>

          <h1>
            Organize seu trabalho.
            <span> Aumente sua produtividade.</span>
          </h1>

          <p>
            Gerencie tarefas, acompanhe o progresso dos seus projetos e mantenha
            sua rotina mais organizada com um quadro Kanban moderno.
          </p>

          <div className="hero-buttons">
            <SignInButton mode="modal">
              <button className="primary-button">Entrar</button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="secondary-button">Cadastre-se</button>
            </SignUpButton>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImage} alt="TaskFlow Mobile" />
        </div>
      </section>

      <section className="features" id="tarefas">
        <div className="section-title">
          <span className="tag tag-dot">Funcionalidades</span>
          <h2>Controle suas tarefas de forma simples</h2>
          <p>Organize seu fluxo de trabalho usando quadros, listas e prioridades.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <h3>📋 Quadros</h3>
            <p>Organize seus projetos em diferentes áreas de trabalho.</p>
          </div>

          <div className="feature-card">
            <h3>📑 Listas</h3>
            <p>Separe suas tarefas em A Fazer, Fazendo e Concluído.</p>
          </div>

          <div className="feature-card">
            <h3>🚀 Prioridades</h3>
            <p>Defina tarefas com prioridade baixa, média ou alta.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works" id="sobre">
        <div className="section-title">
          <span className="tag tag-dot">Como funciona</span>
          <h2>Três passos para se organizar melhor</h2>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span>01</span>
            <h3>Crie suas tarefas</h3>
            <p>Adicione título, descrição e prioridade para cada atividade.</p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Organize em colunas</h3>
            <p>Mova tarefas entre A Fazer, Fazendo e Concluído.</p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Acompanhe o progresso</h3>
            <p>Visualize sua produtividade e mantenha o foco no que importa.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <h3>TaskFlow</h3>

        <p>
          Sistema moderno de gerenciamento de tarefas inspirado em Trello e Notion.
        </p>

        <p>
          Desenvolvido com React • Spring Boot • Clerk • PostgreSQL
        </p>

        <small>© 2026 TaskFlow. Todos os direitos reservados.</small>
      </footer>
    </div>
  )
}

export default App
