import { FormEvent, ReactNode, useState } from "react"

type Screen = "dashboard" | "new-request" | "available" | "requests" | "history" | "profile"
type AuthScreen = "login" | "register"
type Role = "morador" | "coletor"
type IconName = "recycle" | "home" | "plus" | "search" | "clipboard" | "history" | "user" | "bell" | "logout" | "eye" | "eyeOff" | "clock" | "check" | "leaf" | "box" | "weight" | "pin" | "calendar" | "arrow" | "menu" | "close" | "edit" | "trash" | "filter" | "chevron" | "users" | "truck"

const iconPaths: Record<IconName, ReactNode> = {
  recycle: (
    <>
      <path d="m8.2 6.7 2-3.4a2 2 0 0 1 3.5 0l1.1 1.9" />
      <path d="m14.3 2.7.8 2.8-2.8.8" />
      <path d="m16.1 8.1 2 3.4a2 2 0 0 1-1.7 3h-2.3" />
      <path d="m18.8 12.6-2.4 1.8.4 3" />
      <path d="M10.1 14.5H6.2a2 2 0 0 1-1.7-3l1.2-2" />
      <path d="m4.3 10.6 2.6.9 1-2.7" />
    </>
  ),
  home: (
    <>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4.5V3h6v1.5M9 10h6M9 14h6" />
    </>
  ),
  history: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5M12 7v5l3 2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  logout: (
    <>
      <path d="M10 4H5v16h5M14 8l4 4-4 4M8 12h10" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  eyeOff: (
    <>
      <path d="m3 3 18 18M10.6 6.1A10.8 10.8 0 0 1 12 6c6.5 0 10 6 10 6a18 18 0 0 1-2.3 3.1M6.6 6.6C3.7 8.3 2 12 2 12s3.5 6 10 6a10 10 0 0 0 3.4-.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  leaf: (
    <>
      <path d="M20 4C12 4 5 7 5 14c0 3 2 5 5 5 7 0 10-7 10-15Z" />
      <path d="M4 21c2-5 6-9 12-12" />
    </>
  ),
  box: (
    <>
      <path d="m4 7 8-4 8 4-8 4-8-4ZM4 7v10l8 4 8-4V7M12 11v10" />
    </>
  ),
  weight: (
    <>
      <path d="M8 6a4 4 0 0 1 8 0M6 6h12l2 15H4L6 6Z" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4M17 3v4M3 10h18" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14M14 7l5 5-5 5" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  edit: (
    <>
      <path d="m14 5 5 5M4 20l3.5-.7L19 7a2.1 2.1 0 0 0-3-3L3.7 16.5 3 20Z" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6" />
    </>
  ),
  filter: (
    <>
      <path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
}


function Icon({ name, size = 20 }: { name: IconName; size?: number }) {

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

function Logo({
  inverse = false,
  compact = false,
}: {
  inverse?: boolean
  compact?: boolean
}) {
  return (
    <div className={`logo ${inverse ? "logo-inverse" : ""}`}>
      <span className="logo-mark">
        <Icon name="recycle" size={compact ? 22 : 26} />
      </span>
      {!compact && (
        <span>
          Recicla <strong>Comunidade</strong>
        </span>
      )}
    </div>
  )
}

function Button({
  children,
  variant = "primary",
  icon,
  type = "button",
  onClick,
  disabled = false,
  className = "",
}: {
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost" | "danger"
  icon?: IconName
  type?: "button" | "submit"
  onClick?: () => void
  disabled?: boolean
  className?: string
}) {
  return (
    <button
      type={type}
      className={`button button-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
      {icon && <Icon name={icon} size={18} />}
    </button>
  )
}

function Field({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
  trailing,
  name,
}: {
  label: string
  placeholder?: string
  type?: string
  value: string
  onChange: (value: string) => void
  error?: string
  trailing?: ReactNode
  name?: string
}) {
  return (
    <label className={`field ${error ? "field-error" : ""}`}>
      <span className="field-label">{label}</span>
      <span className="field-control">
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {trailing}
      </span>
      {error && <span className="error-text">{error}</span>}
    </label>
  )
}

function RecyclingIllustration() {
  return (
    <svg
      className="recycling-illustration"
      viewBox="0 0 620 470"
      role="img"
      aria-label="Moradores separando recicláveis com apoio de uma coletora"
    >
      <path
        className="ill-ground"
        d="M66 387c51-26 119-36 190-28 62 7 100 28 172 15 56-10 98 4 125 31H66Z"
      />
      <circle className="ill-sun" cx="495" cy="74" r="39" />
      <path
        className="ill-cloud"
        d="M79 101c12-24 49-23 61 0 25-8 43 8 44 27H56c1-17 9-27 23-27Z"
      />
      <path
        className="ill-leaf"
        d="M438 145c22-39 67-31 78-62 11 52-21 78-64 73M457 146c13-20 27-34 46-47"
      />
      <rect
        className="ill-bin-dark"
        x="230"
        y="260"
        width="96"
        height="124"
        rx="14"
      />
      <path className="ill-bin-lid" d="M218 260h120l-9-25h-102Z" />
      <path
        className="ill-white-stroke"
        d="m256 307 13-22h25l12 21M300 287l-4 19-19-5M303 319l-13 23h-25l-12-21M258 340l4-19 19 5"
      />
      <rect
        className="ill-bin-light"
        x="357"
        y="284"
        width="82"
        height="101"
        rx="13"
      />
      <path className="ill-bin-light-top" d="M348 284h100l-7-22h-85Z" />
      <path
        className="ill-person-skin"
        d="M145 169c0-20 14-34 33-34s32 14 32 34c0 17-12 31-32 31s-33-13-33-31Z"
      />
      <path
        className="ill-hair"
        d="M143 167c-4-31 12-51 38-51 24 0 38 18 31 49-9-2-15-10-17-24-11 15-28 22-52 26Z"
      />
      <path
        className="ill-shirt"
        d="M127 231c8-23 26-34 51-34 26 0 44 13 52 39l17 65-42 9-9-42-2 105h-64l5-105-11 54-38-9Z"
      />
      <path
        className="ill-pants"
        d="M133 365h27l-2 39h-37ZM169 365h27l13 39h-37Z"
      />
      <path className="ill-person-skin" d="m89 309 33 8 8-31-32-7Z" />
      <path className="ill-cardboard" d="m81 263 71 17-12 50-71-18Z" />
      <path
        className="ill-cardboard-line"
        d="m81 263 28 31 43-14M109 294l-5 27"
      />
      <path
        className="ill-person-skin"
        d="M481 186c0-18 13-31 30-31s30 13 30 31c0 17-11 29-30 29s-30-12-30-29Z"
      />
      <path
        className="ill-hair"
        d="M479 181c-3-26 11-44 34-44 20 0 33 17 29 42-15 0-27-7-33-20-7 12-16 19-30 22Z"
      />
      <path
        className="ill-vest"
        d="M466 245c7-21 23-31 46-31 24 0 40 12 47 35l14 57-36 9-8-37 3 94h-56l4-94-9 41-35-8Z"
      />
      <path className="ill-vest-stripe" d="M477 260h54M499 217v148" />
      <path
        className="ill-pants-dark"
        d="M477 365h23l-3 39h-30ZM508 365h23l11 39h-32Z"
      />
      <path className="ill-person-skin" d="m436 306 31 8 10-30-30-9Z" />
      <path className="ill-bottle" d="M427 258h19v12l7 12v36h-33v-36l7-12Z" />
      <path
        className="ill-small-leaf"
        d="M95 386c-6-37 13-56 41-64-1 36-13 57-41 64ZM548 386c2-31-12-49-39-57 0 29 13 51 39 57Z"
      />
    </svg>
  )
}

function AuthLayout({
  screen,
  setScreen,
  onLogin,
}: {
  screen: AuthScreen
  setScreen: (s: AuthScreen) => void
  onLogin: (role: Role) => void
}) {
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [role, setRole] = useState<Role>("morador")
  const [submitted, setSubmitted] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const valid =
      screen === "login"
        ? email.includes("@") && password.length >= 4
        : name.trim().length > 2 &&
          email.includes("@") &&
          password.length >= 6 &&
          password === confirm
    if (valid) onLogin(role)
  }

  return (
    <main className="auth-page">
      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <Logo />
          <div className="auth-heading">
            <span className="eyebrow">
              {screen === "login"
                ? "Sua comunidade, mais sustentável"
                : "Faça parte da mudança"}
            </span>
            <h1>
              {screen === "login"
                ? "Bem-vindo ao Recicla Comunidade!"
                : "Crie sua conta"}
            </h1>
            <p>
              {screen === "login"
                ? "Juntos por uma comunidade mais sustentável."
                : "Escolha seu perfil e comece a transformar sua comunidade."}
            </p>
          </div>

          <form className="auth-form" onSubmit={submit} noValidate>
            {screen === "register" && (
              <Field
                label="Nome completo"
                placeholder="Como podemos chamar você?"
                value={name}
                onChange={setName}
                error={
                  submitted && name.trim().length < 3
                    ? "Informe seu nome completo."
                    : undefined
                }
              />
            )}
            <Field
              label="E-mail"
              placeholder="seuemail@exemplo.com"
              type="email"
              value={email}
              onChange={setEmail}
              error={
                submitted && !email.includes("@")
                  ? "Digite um e-mail válido."
                  : undefined
              }
            />
            <Field
              label="Senha"
              placeholder={
                screen === "login"
                  ? "Digite sua senha"
                  : "Mínimo de 6 caracteres"
              }
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={setPassword}
              error={
                submitted && password.length < (screen === "login" ? 4 : 6)
                  ? `A senha deve ter ao menos ${
                      screen === "login" ? 4 : 6
                    } caracteres.`
                  : undefined
              }
              trailing={
                <button
                  className="field-icon"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  <Icon name={showPassword ? "eyeOff" : "eye"} size={19} />
                </button>
              }
            />
            {screen === "register" && (
              <>
                <Field
                  label="Confirmar senha"
                  placeholder="Digite a senha novamente"
                  type="password"
                  value={confirm}
                  onChange={setConfirm}
                  error={
                    submitted && password !== confirm
                      ? "As senhas não coincidem."
                      : undefined
                  }
                />
                <fieldset className="role-fieldset">
                  <legend>Como você quer participar?</legend>
                  <div className="role-grid">
                    <button
                      type="button"
                      className={`role-card ${
                        role === "morador" ? "selected" : ""
                      }`}
                      onClick={() => setRole("morador")}
                    >
                      <span className="role-icon">
                        <Icon name="home" />
                      </span>
                      <span>
                        <strong>Morador</strong>
                        <small>Solicite retiradas de recicláveis</small>
                      </span>
                      <span className="radio-dot" />
                    </button>
                    <button
                      type="button"
                      className={`role-card ${
                        role === "coletor" ? "selected" : ""
                      }`}
                      onClick={() => setRole("coletor")}
                    >
                      <span className="role-icon">
                        <Icon name="truck" />
                      </span>
                      <span>
                        <strong>Coletor</strong>
                        <small>Encontre e realize coletas</small>
                      </span>
                      <span className="radio-dot" />
                    </button>
                  </div>
                </fieldset>
              </>
            )}
            {screen === "login" && (
              <div className="form-options">
                <label className="checkbox">
                  <input type="checkbox" />
                  <span />
                  Lembrar de mim
                </label>
                <button type="button" className="text-link">
                  Esqueceu sua senha?
                </button>
              </div>
            )}
            <Button type="submit" className="auth-submit" icon="arrow">
              {screen === "login" ? "Entrar" : "Criar conta"}
            </Button>
          </form>
          <p className="auth-switch">
            {screen === "login"
              ? "Ainda não tem uma conta?"
              : "Já possui uma conta?"}
            <button
              type="button"
              onClick={() => {
                setScreen(screen === "login" ? "register" : "login")
                setSubmitted(false)
              }}
            >
              {screen === "login" ? "Cadastre-se" : "Entrar"}
            </button>
          </p>
          <p className="demo-tip">
            Para demonstrar, use qualquer e-mail válido e uma senha com 4
            caracteres.
          </p>
        </div>
      </section>
      <aside className="auth-art-panel">
        <div className="art-copy">
          <span className="art-kicker">
            <Icon name="leaf" size={17} /> Impacto local, futuro global
          </span>
          <h2>Reciclar fica mais fácil quando fazemos juntos.</h2>
          <p>
            Conectamos quem quer descartar corretamente a quem transforma
            materiais em novas possibilidades.
          </p>
        </div>
        <RecyclingIllustration />
        <div className="ods-pills">
          <span>ODS 11</span>
          <span>ODS 12</span>
          <p>Cidades sustentáveis e consumo responsável</p>
        </div>
      </aside>
    </main>
  )
}


const residentNav: { id: Screen; label: string; icon: IconName }[] = [

  { id: "dashboard", label: "Início", icon: "home" },
  { id: "new-request", label: "Nova solicitação", icon: "plus" },
  { id: "requests", label: "Minhas solicitações", icon: "clipboard" },
  { id: "history", label: "Histórico", icon: "history" },
  { id: "profile", label: "Meu perfil", icon: "user" },
]
const collectorNav: typeof residentNav = [
  { id: "dashboard", label: "Início", icon: "home" },
  { id: "available", label: "Coletas disponíveis", icon: "search" },
  { id: "requests", label: "Minhas coletas", icon: "clipboard" },
  { id: "history", label: "Histórico", icon: "history" },
  { id: "profile", label: "Meu perfil", icon: "user" },
]

function Sidebar({
  role,
  screen,
  navigate,
  open,
  close,
  logout,
}: {
  role: Role
  screen: Screen
  navigate: (s: Screen) => void
  open: boolean
  close: () => void
  logout: () => void
}) {
  const nav = role === "morador" ? residentNav : collectorNav
  return (
    <>
      {open && (
        <button
          className="sidebar-scrim"
          onClick={close}
          aria-label="Fechar menu"
        />
      )}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-head">
          <Logo inverse />
          <button className="mobile-close" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <div className="profile-mini">
          <div className="avatar">{role === "morador" ? "MC" : "CA"}</div>
          <div>
            <strong>
              {role === "morador" ? "Marina Costa" : "Carlos Alves"}
            </strong>
            <span>
              {role === "morador" ? "Perfil de morador" : "Coletor verificado"}
            </span>
          </div>
        </div>
        <nav className="sidebar-nav" aria-label="Navegação principal">
          <span className="nav-label">MENU PRINCIPAL</span>
          {nav.map((item) => (
            <button
              key={item.id}
              className={screen === item.id ? "active" : ""}
              onClick={() => {
                navigate(item.id)
                close()
              }}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {screen === item.id && <span className="active-indicator" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-impact">
          <span className="impact-icon">
            <Icon name="leaf" />
          </span>
          <div>
            <strong>Seu impacto importa</strong>
            <p>
              Você já ajudou a reciclar <b>48 kg</b> este ano.
            </p>
          </div>
        </div>
        <button className="logout-button" onClick={logout}>
          <Icon name="logout" />
          <span>Sair da conta</span>
        </button>
      </aside>
    </>
  )
}

function Topbar({
  role,
  openMenu,
  setRole,
}: {
  role: Role
  openMenu: () => void
  setRole: (r: Role) => void
}) {
  return (
    <header className="topbar">
      <button
        className="menu-button"
        onClick={openMenu}
        aria-label="Abrir menu"
      >
        <Icon name="menu" />
      </button>
      <div className="topbar-title">
        <span>Recicla Comunidade</span>
        <small>Construindo um futuro mais verde</small>
      </div>
      <div className="top-actions">
        <div className="role-demo">
          <span>Visualizar como</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            aria-label="Alternar perfil de demonstração"
          >
            <option value="morador">Morador</option>
            <option value="coletor">Coletor</option>
          </select>
        </div>
        <button className="notification-button" aria-label="Notificações">
          <Icon name="bell" />
          <span />
        </button>
        <div className="top-avatar">{role === "morador" ? "MC" : "CA"}</div>
      </div>
    </header>
  )
}

const statuses = {
  Pendente: "pending",
  Aceita: "accepted",
  Coletada: "collected",
  Cancelada: "cancelled",
}
function Status({ children }: { children: keyof typeof statuses }) {
  return (
    <span className={`status status-${statuses[children]}`}>
      <span />
      {children}
    </span>
  )
}

function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  )
}

function MetricCard({
  label,
  value,
  helper,
  icon,
  tone,
}: {
  label: string
  value: string
  helper: string
  icon: IconName
  tone: string
}) {
  return (
    <article className="metric-card">
      <div className={`metric-icon tone-${tone}`}>
        <Icon name={icon} />
      </div>
      <div className="metric-copy">
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{helper}</small>
      </div>
      <span className="metric-arrow">
        <Icon name="chevron" size={17} />
      </span>
    </article>
  )
}

function Dashboard({
  role,
  navigate,
}: {
  role: Role
  navigate: (s: Screen) => void
}) {
  return (
    <div className="page dashboard-page">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="welcome-label">
            <Icon name="leaf" size={16} /> BOM TER VOCÊ AQUI
          </span>
          <h1>Olá, {role === "morador" ? "Marina" : "Carlos"}!</h1>
          <p>
            Pequenas atitudes fazem uma grande diferença para o nosso planeta.
          </p>
          <Button
            variant="secondary"
            icon="arrow"
            onClick={() =>
              navigate(role === "morador" ? "new-request" : "available")
            }
          >
            {role === "morador"
              ? "Solicitar uma coleta"
              : "Ver coletas disponíveis"}
          </Button>
        </div>
        <div className="welcome-graphic">
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
          <span className="hero-recycle">
            <Icon name="recycle" size={74} />
          </span>
          <span className="floating-leaf">
            <Icon name="leaf" size={30} />
          </span>
        </div>
      </section>

      <div className="section-title">
        <div>
          <h2>Resumo da sua atividade</h2>
          <p>Acompanhe seu impacto na comunidade</p>
        </div>
        <span>Atualizado agora</span>
      </div>
      <section className="metrics-grid">
        <MetricCard
          label="Solicitações pendentes"
          value={role === "morador" ? "03" : "12"}
          helper="+1 nesta semana"
          icon="clock"
          tone="yellow"
        />
        <MetricCard
          label="Coletas aceitas"
          value={role === "morador" ? "02" : "04"}
          helper="Em andamento"
          icon="clipboard"
          tone="blue"
        />
        <MetricCard
          label="Coletas concluídas"
          value={role === "morador" ? "08" : "36"}
          helper="+3 este mês"
          icon="check"
          tone="green"
        />
        <MetricCard
          label="Materiais coletados"
          value={role === "morador" ? "48 kg" : "286 kg"}
          helper="Impacto acumulado"
          icon="weight"
          tone="dark"
        />
      </section>

      <section className="dashboard-lower">
        <div className="activity-card panel">
          <div className="panel-heading">
            <div>
              <h2>Atividade recente</h2>
              <p>Últimas movimentações das suas coletas</p>
            </div>
            <button onClick={() => navigate("requests")}>
              Ver todas <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="activity-list">
            {[
              {
                icon: "box" as IconName,
                name: "Papelão e papel",
                meta: "#RC-2025-031 • 12 kg",
                status: "Pendente" as const,
                date: "Hoje, 09:40",
              },
              {
                icon: "recycle" as IconName,
                name: "Plásticos",
                meta: "#RC-2025-028 • 8 kg",
                status: "Aceita" as const,
                date: "Ontem, 14:15",
              },
              {
                icon: "check" as IconName,
                name: "Vidro",
                meta: "#RC-2025-021 • 16 kg",
                status: "Coletada" as const,
                date: "18 jun, 10:20",
              },
            ].map((item) => (
              <div className="activity-row" key={item.meta}>
                <span className="activity-icon">
                  <Icon name={item.icon} />
                </span>
                <div className="activity-main">
                  <strong>{item.name}</strong>
                  <span>{item.meta}</span>
                </div>
                <Status>{item.status}</Status>
                <time>{item.date}</time>
                <Icon name="chevron" size={17} />
              </div>
            ))}
          </div>
        </div>
        <div className="impact-card panel">
          <div className="panel-heading">
            <div>
              <h2>Seu impacto</h2>
              <p>Resultado que inspira</p>
            </div>
            <span className="impact-leaf">
              <Icon name="leaf" />
            </span>
          </div>
          <div className="impact-number">
            <strong>{role === "morador" ? "48" : "286"}</strong>
            <span>
              kg
              <br />
              reciclados
            </span>
          </div>
          <div className="progress-track">
            <span style={{ width: role === "morador" ? "68%" : "86%" }} />
          </div>
          <p>
            Isso equivale a aproximadamente{" "}
            <strong>
              {role === "morador" ? "4" : "23"} árvores preservadas.
            </strong>
          </p>
          <div className="impact-badge">
            <Icon name="check" size={15} /> Você está entre os 20% que mais
            reciclam!
          </div>
        </div>
      </section>
    </div>
  )
}

function NewRequest({ onCreated }: { onCreated: () => void }) {
  const [material, setMaterial] = useState("")
  const [weight, setWeight] = useState("")
  const [address, setAddress] = useState("")
  const [notes, setNotes] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [success, setSuccess] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (material && Number(weight) > 0 && address.trim().length > 5) {
      setSuccess(true)
      onCreated()
    }
  }
  if (success)
    return (
      <div className="page centered-state">
        <div className="success-state panel">
          <span className="success-icon">
            <Icon name="check" size={36} />
          </span>
          <span className="eyebrow">SOLICITAÇÃO #RC-2025-032</span>
          <h1>Sua solicitação foi cadastrada com sucesso!</h1>
          <p>
            Ela já está visível para coletores próximos e aparecerá inicialmente
            com o status <strong>Pendente</strong>.
          </p>
          <Status>Pendente</Status>
          <Button onClick={() => setSuccess(false)} icon="plus">
            Cadastrar outra solicitação
          </Button>
        </div>
      </div>
    )
  return (
    <div className="page">
      <PageHeading
        eyebrow="NOVA SOLICITAÇÃO"
        title="O que vamos reciclar hoje?"
        description="Preencha os dados abaixo para encontrarmos um coletor perto de você."
      />
      <div className="form-layout">
        <form className="request-form panel" onSubmit={submit}>
          <div className="form-section-title">
            <span>01</span>
            <div>
              <h2>Material e quantidade</h2>
              <p>Conte um pouco sobre o que está disponível.</p>
            </div>
          </div>
          <label
            className={`field ${submitted && !material ? "field-error" : ""}`}
          >
            <span className="field-label">Tipo de material</span>
            <span className="field-control select-control">
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
              >
                <option value="">Selecione um material</option>
                <option>Papel</option>
                <option>Papelão</option>
                <option>Plástico</option>
                <option>Vidro</option>
                <option>Metal</option>
              </select>
              <Icon name="chevron" size={17} />
            </span>
            {submitted && !material && (
              <span className="error-text">Selecione o tipo de material.</span>
            )}
          </label>
          <Field
            label="Quantidade estimada (kg)"
            placeholder="Ex.: 10"
            type="number"
            value={weight}
            onChange={setWeight}
            error={
              submitted && Number(weight) <= 0
                ? "Informe uma quantidade maior que zero."
                : undefined
            }
          />
          <div className="form-divider" />
          <div className="form-section-title">
            <span>02</span>
            <div>
              <h2>Local da retirada</h2>
              <p>Informe onde o material deverá ser coletado.</p>
            </div>
          </div>
          <Field
            label="Endereço de retirada"
            placeholder="Rua, número, bairro e complemento"
            value={address}
            onChange={setAddress}
            error={
              submitted && address.trim().length <= 5
                ? "Informe um endereço completo."
                : undefined
            }
          />
          <label className="field">
            <span className="field-label">
              Observações adicionais <small>(opcional)</small>
            </span>
            <span className="field-control textarea-control">
              <textarea
                placeholder="Ex.: disponível após as 14h, chamar no portão..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={240}
              />
            </span>
            <span className="char-count">{notes.length}/240</span>
          </label>
          <Button type="submit" icon="arrow">
            Cadastrar solicitação
          </Button>
        </form>
        <aside className="form-aside">
          <div className="tip-card">
            <span className="tip-icon">
              <Icon name="leaf" />
            </span>
            <h3>Prepare seus materiais</h3>
            <p>
              Separe por categoria, mantenha as embalagens limpas e deixe tudo
              em um local seco.
            </p>
          </div>
          <div className="process-card panel">
            <h3>Como funciona?</h3>
            {[
              "Você cadastra a solicitação",
              "Um coletor próximo aceita",
              "A retirada é combinada",
              "O material ganha novo destino",
            ].map((text, i) => (
              <div key={text}>
                <span>{i + 1}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}

const availableSeed = [
  {
    id: "#RC-2025-041",
    material: "Papelão",
    kg: "18 kg",
    region: "Jardim Primavera",
    date: "Hoje, 08:35",
    color: "cardboard",
  },
  {
    id: "#RC-2025-039",
    material: "Plástico",
    kg: "12 kg",
    region: "Vila Nova",
    date: "Hoje, 07:10",
    color: "plastic",
  },
  {
    id: "#RC-2025-036",
    material: "Vidro",
    kg: "24 kg",
    region: "Centro",
    date: "Ontem, 16:45",
    color: "glass",
  },
  {
    id: "#RC-2025-034",
    material: "Metal",
    kg: "9 kg",
    region: "Parque Verde",
    date: "Ontem, 13:20",
    color: "metal",
  },
]

function AvailableCollections({
  items,
  accept,
}: {
  items: typeof availableSeed
  accept: (id: string) => void
}) {
  const [accepted, setAccepted] = useState("")
  const doAccept = (id: string) => {
    setAccepted(id)
    setTimeout(() => accept(id), 900)
  }
  return (
    <div className="page">
      <PageHeading
        eyebrow="PARA COLETORES"
        title="Coletas disponíveis"
        description="Encontre solicitações próximas e ajude materiais a terem um novo destino."
        action={
          <Button variant="secondary" icon="pin">
            Usar minha localização
          </Button>
        }
      />
      {accepted && (
        <div className="inline-success">
          <Icon name="check" /> Coleta aceita! Ela foi adicionada às suas
          coletas em andamento.
        </div>
      )}
      <div className="filter-bar panel">
        <div className="search-box">
          <Icon name="search" />
          <input placeholder="Buscar por material ou bairro..." />
        </div>
        <button>
          <Icon name="filter" /> Filtros
        </button>
        <span>{items.length} solicitações encontradas</span>
      </div>
      {items.length ? (
        <div className="collection-grid">
          {items.map((item) => (
            <article className="collection-card panel" key={item.id}>
              <div className="collection-card-head">
                <span className={`material-visual material-${item.color}`}>
                  <Icon
                    name={item.material === "Plástico" ? "recycle" : "box"}
                    size={28}
                  />
                </span>
                <Status>Pendente</Status>
              </div>
              <span className="request-id">{item.id}</span>
              <h2>{item.material}</h2>
              <div className="collection-meta">
                <span>
                  <Icon name="weight" />
                  {item.kg}
                </span>
                <span>
                  <Icon name="pin" />
                  {item.region}
                </span>
                <span>
                  <Icon name="calendar" />
                  {item.date}
                </span>
              </div>
              <div className="collection-actions">
                <Button variant="secondary">Ver detalhes</Button>
                <Button
                  onClick={() => doAccept(item.id)}
                  disabled={accepted === item.id}
                >
                  {accepted === item.id ? "Aceita" : "Aceitar coleta"}
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state panel">
          <span>
            <Icon name="check" size={34} />
          </span>
          <h2>Tudo coletado por aqui!</h2>
          <p>
            Não há novas solicitações disponíveis no momento. Volte em breve.
          </p>
        </div>
      )}
    </div>
  )
}

function Requests({
  role,
  extraPending,
}: {
  role: Role
  extraPending: boolean
}) {
  const [cancelled, setCancelled] = useState<string[]>([])
  const rows =
    role === "morador"
      ? [
          ...(extraPending
            ? [
                {
                  id: "#RC-2025-032",
                  material: "Novo material",
                  kg: "—",
                  date: "Hoje",
                  status: "Pendente" as const,
                },
              ]
            : []),
          {
            id: "#RC-2025-031",
            material: "Papelão e papel",
            kg: "12 kg",
            date: "24 jun 2025",
            status: "Pendente" as const,
          },
          {
            id: "#RC-2025-028",
            material: "Plástico",
            kg: "8 kg",
            date: "22 jun 2025",
            status: "Aceita" as const,
          },
          {
            id: "#RC-2025-021",
            material: "Vidro",
            kg: "16 kg",
            date: "18 jun 2025",
            status: "Coletada" as const,
          },
          {
            id: "#RC-2025-018",
            material: "Metal",
            kg: "6 kg",
            date: "12 jun 2025",
            status: "Cancelada" as const,
          },
        ]
      : [
          {
            id: "#RC-2025-039",
            material: "Plástico",
            kg: "12 kg",
            date: "Hoje",
            status: "Aceita" as const,
          },
          {
            id: "#RC-2025-028",
            material: "Papelão",
            kg: "22 kg",
            date: "22 jun 2025",
            status: "Aceita" as const,
          },
          {
            id: "#RC-2025-021",
            material: "Vidro",
            kg: "16 kg",
            date: "18 jun 2025",
            status: "Coletada" as const,
          },
        ]
  return (
    <div className="page">
      <PageHeading
        eyebrow={role === "morador" ? "ACOMPANHAMENTO" : "MINHA ROTA"}
        title={role === "morador" ? "Minhas solicitações" : "Minhas coletas"}
        description={
          role === "morador"
            ? "Acompanhe cada etapa das suas solicitações de coleta."
            : "Gerencie as coletas aceitas e registre as retiradas concluídas."
        }
      />
      <div className="tabs">
        <button className="active">
          Todas <span>{rows.length}</span>
        </button>
        <button>Pendentes</button>
        <button>Em andamento</button>
        <button>Concluídas</button>
      </div>
      <div className="requests-table panel">
        <div className="table-head">
          <span>Solicitação</span>
          <span>Material</span>
          <span>Quantidade</span>
          <span>Data</span>
          <span>Status</span>
          <span>Ações</span>
        </div>
        {rows.map((row) => {
          const status = cancelled.includes(row.id) ? "Cancelada" : row.status
          return (
            <div className="table-row" key={row.id}>
              <strong>{row.id}</strong>
              <span data-label="Material">{row.material}</span>
              <span data-label="Quantidade">{row.kg}</span>
              <span data-label="Data">{row.date}</span>
              <Status>{status}</Status>
              <div className="row-actions">
                {status === "Pendente" ? (
                  <>
                    <button title="Editar">
                      <Icon name="edit" size={17} />
                    </button>
                    <button
                      title="Cancelar"
                      onClick={() => setCancelled([...cancelled, row.id])}
                    >
                      <Icon name="trash" size={17} />
                    </button>
                  </>
                ) : (
                  <button title="Ver detalhes">
                    <Icon name="chevron" size={17} />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function HistoryPage({ role }: { role: Role }) {
  const history = [
    {
      material: "Vidro",
      date: "18 jun 2025",
      kg: "16 kg",
      collector: role === "morador" ? "Cooperativa Novo Ciclo" : "Marina Costa",
    },
    {
      material: "Papelão",
      date: "08 jun 2025",
      kg: "14 kg",
      collector: role === "morador" ? "Carlos Alves" : "João Rodrigues",
    },
    {
      material: "Plástico",
      date: "29 mai 2025",
      kg: "10 kg",
      collector: role === "morador" ? "EcoColeta Central" : "Ana Santos",
    },
    {
      material: "Metal",
      date: "12 mai 2025",
      kg: "8 kg",
      collector: role === "morador" ? "Carlos Alves" : "Paulo Lima",
    },
  ]
  return (
    <div className="page">
      <PageHeading
        eyebrow="IMPACTO ACUMULADO"
        title="Histórico de coletas"
        description="Relembre as coletas concluídas e acompanhe sua contribuição ambiental."
      />
      <div className="history-summary">
        <div className="history-total">
          <span>
            <Icon name="weight" />
          </span>
          <div>
            <small>Total reciclado</small>
            <strong>{role === "morador" ? "48 kg" : "286 kg"}</strong>
            <p>em 2025</p>
          </div>
        </div>
        <div>
          <small>Coletas concluídas</small>
          <strong>{role === "morador" ? "08" : "36"}</strong>
        </div>
        <div>
          <small>Materiais mais reciclados</small>
          <strong>Papelão</strong>
        </div>
      </div>
      <div className="history-toolbar">
        <div>
          <Icon name="calendar" />
          <span>01 jan — 30 jun 2025</span>
        </div>
        <div>
          <Icon name="filter" />
          <span>Todos os materiais</span>
        </div>
        <Button variant="secondary">Aplicar filtros</Button>
      </div>
      <div className="history-grid">
        {history.map((item, i) => (
          <article className="history-card panel" key={item.date}>
            <span className="history-icon">
              <Icon name={i % 2 ? "box" : "recycle"} />
            </span>
            <div>
              <small>COLETA CONCLUÍDA</small>
              <h2>{item.material}</h2>
              <p>
                <Icon name="calendar" size={15} />
                {item.date}
              </p>
              <p>
                <Icon name="users" size={15} />
                {item.collector}
              </p>
            </div>
            <div className="history-weight">
              <strong>{item.kg}</strong>
              <Status>Coletada</Status>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function ProfilePage({ role }: { role: Role }) {
  return (
    <div className="page">
      <PageHeading
        eyebrow="SUA CONTA"
        title="Meu perfil"
        description="Mantenha seus dados atualizados para facilitar as coletas."
      />
      <div className="profile-layout">
        <aside className="profile-card panel">
          <div className="profile-avatar">
            {role === "morador" ? "MC" : "CA"}
            <button>
              <Icon name="edit" size={15} />
            </button>
          </div>
          <h2>{role === "morador" ? "Marina Costa" : "Carlos Alves"}</h2>
          <p>
            {role === "morador"
              ? "Moradora desde maio de 2025"
              : "Coletor verificado desde 2024"}
          </p>
          <div className="verified">
            <Icon name="check" size={15} /> Perfil verificado
          </div>
        </aside>
        <form
          className="profile-form panel"
          onSubmit={(e) => e.preventDefault()}
        >
          <h2>Informações pessoais</h2>
          <div className="two-columns">
            <Field
              label="Nome completo"
              value={role === "morador" ? "Marina Costa" : "Carlos Alves"}
              onChange={() => {}}
            />
            <Field
              label="E-mail"
              value={
                role === "morador" ? "marina@exemplo.com" : "carlos@exemplo.com"
              }
              onChange={() => {}}
            />
            <Field
              label="Telefone"
              value="(11) 98765-4321"
              onChange={() => {}}
            />
            <Field
              label="Bairro"
              value="Jardim Primavera"
              onChange={() => {}}
            />
          </div>
          <Button>Salvar alterações</Button>
        </form>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="app-footer">
      <p>
        <strong>Recicla Comunidade</strong> — Conectando pessoas por um futuro
        sustentável.
      </p>
      <div>
        <span>ODS 11</span>
        <span>ODS 12</span>
        <p>
          Projeto acadêmico desenvolvido por estudantes de Análise e
          Desenvolvimento de Sistemas.
        </p>
      </div>
    </footer>
  )
}

function AppShell({
  role,
  setRole,
  logout,
}: {
  role: Role
  setRole: (r: Role) => void
  logout: () => void
}) {
  const [screen, setScreen] = useState<Screen>("dashboard")
  const [menuOpen, setMenuOpen] = useState(false)
  const [available, setAvailable] = useState(availableSeed)
  const [extraPending, setExtraPending] = useState(false)
  const navigate = (s: Screen) => setScreen(s)
  const switchRole = (r: Role) => {
    setRole(r)
    setScreen("dashboard")
  }
  let content: ReactNode
  if (screen === "dashboard")
    content = <Dashboard role={role} navigate={navigate} />
  else if (screen === "new-request")
    content = <NewRequest onCreated={() => setExtraPending(true)} />
  else if (screen === "available")
    content = (
      <AvailableCollections
        items={available}
        accept={(id) =>
          setAvailable(available.filter((item) => item.id !== id))
        }
      />
    )
  else if (screen === "requests")
    content = <Requests role={role} extraPending={extraPending} />
  else if (screen === "history") content = <HistoryPage role={role} />
  else content = <ProfilePage role={role} />
  return (
    <div className="app-shell">
      <Sidebar
        role={role}
        screen={screen}
        navigate={navigate}
        open={menuOpen}
        close={() => setMenuOpen(false)}
        logout={logout}
      />
      <div className="app-main">
        <Topbar
          role={role}
          openMenu={() => setMenuOpen(true)}
          setRole={switchRole}
        />
        <main className="content">{content}</main>
        <Footer />
      </div>
    </div>
  )
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(false)
  const [authScreen, setAuthScreen] = useState<AuthScreen>("login")
  const [role, setRole] = useState<Role>("morador")
  if (!authenticated)
    return (
      <AuthLayout
        screen={authScreen}
        setScreen={setAuthScreen}
        onLogin={(selectedRole) => {
          setRole(selectedRole)
          setAuthenticated(true)
        }}
      />
    )
  return (
    <AppShell
      role={role}
      setRole={setRole}
      logout={() => setAuthenticated(false)}
    />
  )
}
