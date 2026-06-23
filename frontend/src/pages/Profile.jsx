import { useUser, UserButton } from '@clerk/clerk-react'
import {
  Mail,
  ShieldCheck,
  UserRound,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ListTodo
} from 'lucide-react'

function Profile({ tasks = [] }) {
  const { user } = useUser()

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(task => task.status === 'Concluído').length
  const pendingTasks = tasks.filter(task => task.status !== 'Concluído').length

  const createdAt = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('pt-BR')
    : 'Não informado'

  return (
    <main className="profile-page">
      <section className="profile-header">
        <span className="tag">Minha conta</span>
        <h1>Perfil do usuário</h1>
        <p>Gerencie suas informações e acompanhe seus dados no TaskFlow.</p>
      </section>

      <section className="profile-layout">
        <div className="profile-main-card">
          <div className="profile-cover" />

          <div className="profile-user-content">
            <img
              src={user?.imageUrl}
              alt="Foto de perfil"
              className="profile-avatar"
            />

            <h2>{user?.fullName || 'Usuário TaskFlow'}</h2>

            <p className="profile-email">
              {user?.primaryEmailAddress?.emailAddress}
            </p>

            <div className="profile-clerk-button">
              <UserButton afterSignOutUrl="/" />
              <span>Gerenciar conta</span>
            </div>
          </div>
        </div>

        <div className="profile-info-card">
          <h3>Informações da conta</h3>

          <div className="profile-info-item">
            <UserRound size={20} />
            <div>
              <span>Nome</span>
              <strong>{user?.fullName || 'Não informado'}</strong>
            </div>
          </div>

          <div className="profile-info-item">
            <Mail size={20} />
            <div>
              <span>Email</span>
              <strong>{user?.primaryEmailAddress?.emailAddress}</strong>
            </div>
          </div>

          <div className="profile-info-item">
            <CalendarDays size={20} />
            <div>
              <span>Membro desde</span>
              <strong>{createdAt}</strong>
            </div>
          </div>

          <div className="profile-info-item">
            <ShieldCheck size={20} />
            <div>
              <span>Autenticação</span>
              <strong>Protegida pelo Clerk</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="profile-stats">
        <div className="profile-stat-card">
          <ListTodo size={24} />
          <span>Total de tarefas</span>
          <strong>{totalTasks}</strong>
        </div>

        <div className="profile-stat-card">
          <CheckCircle2 size={24} />
          <span>Concluídas</span>
          <strong>{completedTasks}</strong>
        </div>

        <div className="profile-stat-card">
          <Clock3 size={24} />
          <span>Pendentes</span>
          <strong>{pendingTasks}</strong>
        </div>
      </section>
    </main>
  )
}

export default Profile