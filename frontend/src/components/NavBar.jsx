import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser
} from '@clerk/clerk-react'

function Navbar({ setPage, theme, setTheme }) {
  const { user } = useUser()
  const { isSignedIn } = useUser()

  function goHome() {
    setPage('home')
  }

  function goAbout() {
    setPage('about')
  }

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <h2 onClick={() => setPage(isSignedIn ? 'dashboard' : 'home')}>
          TaskFlow
        </h2>
      </div>

      <div className="nav-center">

        <SignedOut>
          <a onClick={() => setPage('home')}>Início</a>
          <a onClick={() => setPage('about')}>Sobre</a>
        </SignedOut>

        <SignedIn>
          <a onClick={() => setPage('dashboard')}>Dashboard</a>
          <a onClick={() => setPage('tasks')}>Tarefas</a>
          <a onClick={() => setPage('about')}>Sobre</a>
          <a onClick={() => setPage('profile')}>Perfil</a>
        </SignedIn>
      </div>

      <div className="nav-right">

        <SignedIn>
  <div className="nav-logged-actions">
    <button
      type="button"
      className="theme-toggle-btn"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    >
      {theme === 'light' ? '◐' : '◑'}
    </button>

    <div className="nav-user-area">
      <span className="nav-user-name">
        {user?.firstName ? `Olá, ${user.firstName}` : 'Meu Perfil'}
      </span>
      <UserButton afterSignOutUrl="/" />
    </div>
  </div>
</SignedIn>

        <SignedOut>
          <div className="nav-auth-buttons">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              >
              {theme === 'light' ? '◐' : '◑'}
            </button>

            <SignInButton mode="modal">
              <button className="nav-profile-btn">Entrar</button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="nav-profile-btn nav-signup-btn">
                Cadastre-se
              </button>
            </SignUpButton>
          </div>
        </SignedOut>
      </div>
    </nav>
  )
}

export default Navbar