import { useEffect, useMemo, useState } from 'react'

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: 'Smart Attendance Tracker',
    category: 'React',
    year: '2026',
    status: 'Live',
    summary:
      'Real-time 75% attendance predictor with SVG progress ring and what-if class simulation.',
    tech: ['React 19', 'SVG', 'useMemo'],
    highlight: 'Calculates exact classes needed or safe skips dynamically.',
  },
  {
    id: 2,
    title: 'Full-Stack Portfolio Hub',
    category: 'Full-Stack',
    year: '2026',
    status: 'Deployed',
    summary:
      'Responsive single-page application built with Vite, versioned on GitHub, and hosted on Vercel.',
    tech: ['Vite', 'GitHub', 'Vercel'],
    highlight: 'Zero-config CI/CD pipeline on every push to main.',
  },
  {
    id: 3,
    title: 'Interactive Task & Sprint Board',
    category: 'UI/UX',
    year: '2026',
    status: 'Interactive',
    summary:
      'Priority-based study planner with live search, status filtering, and instant completion metrics.',
    tech: ['State Management', 'CSS Grid', 'Accessibility'],
    highlight: 'Keyboard-friendly controls and responsive card layout.',
  },
]

const SKILLS = [
  { name: 'React & Hooks (useState, useEffect, useMemo)', level: 92 },
  { name: 'Modern JavaScript (ES6+)', level: 88 },
  { name: 'Responsive CSS & UI Design', level: 90 },
  { name: 'Git, GitHub & Vercel Deployment', level: 85 },
]

const INITIAL_TASKS = [
  {
    id: 1,
    title: 'Build responsive React UI in App.jsx',
    category: 'Project',
    priority: 'High',
    done: true,
  },
  {
    id: 2,
    title: 'Push source code to GitHub main branch',
    category: 'Practice',
    priority: 'High',
    done: true,
  },
  {
    id: 3,
    title: 'Present live Vercel deployment to teacher',
    category: 'Assignment',
    priority: 'Medium',
    done: false,
  },
]

// Safe recursive-descent arithmetic parser (supports +, -, *, /, parentheses, decimals)
function evaluateExpression(input) {
  const cleaned = input.replace(/\s+/g, '')
  if (!cleaned) return { ok: false, error: 'Enter an expression like 2 + 3' }
  if (!/^[0-9+\-*/().]+$/.test(cleaned)) {
    return { ok: false, error: 'Only numbers and + - * / ( ) are allowed' }
  }

  let pos = 0

  function parseExpression() {
    let value = parseTerm()
    while (pos < cleaned.length && (cleaned[pos] === '+' || cleaned[pos] === '-')) {
      const op = cleaned[pos++]
      const right = parseTerm()
      value = op === '+' ? value + right : value - right
    }
    return value
  }

  function parseTerm() {
    let value = parseFactor()
    while (pos < cleaned.length && (cleaned[pos] === '*' || cleaned[pos] === '/')) {
      const op = cleaned[pos++]
      const right = parseFactor()
      if (op === '/' && right === 0) {
        throw new Error('Division by zero')
      }
      value = op === '*' ? value * right : value / right
    }
    return value
  }

  function parseFactor() {
    if (cleaned[pos] === '+') {
      pos++
      return parseFactor()
    }
    if (cleaned[pos] === '-') {
      pos++
      return -parseFactor()
    }
    if (cleaned[pos] === '(') {
      pos++
      const value = parseExpression()
      if (cleaned[pos] !== ')') throw new Error('Missing closing parenthesis')
      pos++
      return value
    }
    const start = pos
    let dotCount = 0
    while (
      pos < cleaned.length &&
      ((cleaned[pos] >= '0' && cleaned[pos] <= '9') || cleaned[pos] === '.')
    ) {
      if (cleaned[pos] === '.') dotCount++
      if (dotCount > 1) throw new Error('Invalid number format')
      pos++
    }
    if (start === pos) throw new Error('Unexpected syntax')
    const num = Number(cleaned.slice(start, pos))
    if (Number.isNaN(num)) throw new Error('Invalid number')
    return num
  }

  try {
    const result = parseExpression()
    if (pos !== cleaned.length) {
      return { ok: false, error: 'Unexpected character near end' }
    }
    if (!Number.isFinite(result)) {
      return { ok: false, error: 'Result is not finite' }
    }
    const formatted = Number.isInteger(result) ? result : Number(result.toFixed(4))
    return { ok: true, value: formatted }
  } catch (err) {
    return { ok: false, error: err.message || 'Invalid expression' }
  }
}

function getGreeting(hour) {
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

function App() {
  const year = 2026
  const [studentName, setStudentName] = useState('Aakash')
  const [editingName, setEditingName] = useState(false)
  const [theme, setTheme] = useState('dark')
  const [activeTab, setActiveTab] = useState('overview')
  const [now, setNow] = useState(() => new Date())

  // Overview states
  const [projectFilter, setProjectFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [toast, setToast] = useState('')

  // Attendance calculator states
  const [attended, setAttended] = useState(38)
  const [totalClasses, setTotalClasses] = useState(46)
  const [targetPct, setTargetPct] = useState(75)

  // Task board states
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskPriority, setNewTaskPriority] = useState('Medium')
  const [newTaskCategory, setNewTaskCategory] = useState('Assignment')
  const [taskFilter, setTaskFilter] = useState('All')
  const [taskSearch, setTaskSearch] = useState('')

  // React Lab states
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)
  const [expression, setExpression] = useState('2 + 3')

  useEffect(() => {
    document.title = `${studentName || 'Aakash'} · Interactive React Showcase ${year}`
  }, [studentName, year])

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return INITIAL_PROJECTS
    return INITIAL_PROJECTS.filter((p) => p.category === projectFilter)
  }, [projectFilter])

  const attendanceStats = useMemo(() => {
    const safeTotal = Math.max(1, totalClasses)
    const safeAttended = Math.min(attended, safeTotal)
    const currentPct = (safeAttended / safeTotal) * 100
    const targetRatio = targetPct / 100
    const meetsTarget = currentPct >= targetPct

    let advice = ''
    if (meetsTarget) {
      const canMiss = Math.floor(safeAttended / targetRatio - safeTotal)
      advice =
        canMiss > 0
          ? `Great standing! You can safely miss up to ${canMiss} ${canMiss === 1 ? 'class' : 'classes'
          } and still stay at or above ${targetPct}%.`
          : `Right on target! Attend the next class to build a safety buffer above ${targetPct}%.`
    } else {
      const numerator = targetRatio * safeTotal - safeAttended
      const denominator = 1 - targetRatio
      const needToAttend =
        denominator <= 0 ? 0 : Math.ceil(numerator / denominator)
      advice = `Attend the next ${needToAttend} ${needToAttend === 1 ? 'class' : 'classes'
        } consecutively to reach ${targetPct}%.`
    }

    return {
      safeAttended,
      safeTotal,
      currentPct: Number(currentPct.toFixed(1)),
      meetsTarget,
      advice,
    }
  }, [attended, totalClasses, targetPct])

  const taskStats = useMemo(() => {
    const completed = tasks.filter((t) => t.done).length
    const total = tasks.length
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100)
    return { completed, total, pct }
  }, [tasks])

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        taskFilter === 'All' ||
        (taskFilter === 'Active' && !task.done) ||
        (taskFilter === 'Completed' && task.done)
      const matchesQuery = task.title
        .toLowerCase()
        .includes(taskSearch.trim().toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [tasks, taskFilter, taskSearch])

  const evalResult = useMemo(() => evaluateExpression(expression), [expression])

  function handleAddTask(e) {
    e.preventDefault()
    const trimmed = newTaskTitle.trim()
    if (!trimmed) return
    setTasks((prev) => [
      {
        id: Date.now(),
        title: trimmed,
        category: newTaskCategory,
        priority: newTaskPriority,
        done: false,
      },
      ...prev,
    ])
    setNewTaskTitle('')
    setToast('Task added to board')
  }

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    )
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  function handleContactSubmit(e) {
    e.preventDefault()
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setToast('Please complete all feedback fields.')
      return
    }
    setToast(`Thanks ${contactForm.name.trim()}! Feedback recorded locally.`)
    setContactForm({ name: '', email: '', message: '' })
  }

  const ringRadius = 54
  const ringCircumference = 2 * Math.PI * ringRadius
  const ringOffset =
    ringCircumference -
    (Math.min(100, Math.max(0, attendanceStats.currentPct)) / 100) * ringCircumference

  const greeting = getGreeting(now.getHours())
  const formattedTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <div className={`app-shell theme-${theme}`}>
      <style>{`
        #root {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          border-inline: none !important;
          text-align: left !important;
          display: block !important;
        }

        .app-shell {
          --bg-page: #070b14;
          --bg-surface: rgba(17, 24, 39, 0.72);
          --bg-card: rgba(23, 31, 48, 0.85);
          --bg-input: rgba(10, 15, 28, 0.85);
          --text-main: #f3f6fc;
          --text-muted: #94a3b8;
          --border-soft: rgba(148, 163, 184, 0.16);
          --accent-primary: #6366f1;
          --accent-secondary: #06b6d4;
          --accent-emerald: #10b981;
          --accent-amber: #f59e0b;
          --accent-rose: #f43f5e;
          --shadow-card: 0 20px 45px -18px rgba(0, 0, 0, 0.6);

          min-height: 100svh;
          background:
            radial-gradient(circle at 12% 10%, rgba(99, 102, 241, 0.18), transparent 38%),
            radial-gradient(circle at 88% 15%, rgba(6, 182, 212, 0.14), transparent 36%),
            radial-gradient(circle at 50% 95%, rgba(16, 185, 129, 0.10), transparent 42%),
            var(--bg-page);
          color: var(--text-main);
          font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
          transition: background 0.3s ease, color 0.3s ease;
          padding-bottom: 48px;
          box-sizing: border-box;
        }

        .app-shell.theme-light {
          --bg-page: #f4f7fb;
          --bg-surface: rgba(255, 255, 255, 0.85);
          --bg-card: rgba(255, 255, 255, 0.96);
          --bg-input: #f8fafc;
          --text-main: #0f172a;
          --text-muted: #475569;
          --border-soft: rgba(15, 23, 42, 0.1);
          --shadow-card: 0 18px 36px -18px rgba(15, 23, 42, 0.18);
          background:
            radial-gradient(circle at 10% 8%, rgba(99, 102, 241, 0.12), transparent 40%),
            radial-gradient(circle at 90% 14%, rgba(6, 182, 212, 0.12), transparent 36%),
            var(--bg-page);
        }

        .app-shell * {
          box-sizing: border-box;
        }

        .topbar {
          position: sticky;
          top: 0;
          z-index: 30;
          backdrop-filter: blur(14px);
          background: var(--bg-surface);
          border-bottom: 1px solid var(--border-soft);
        }

        .topbar-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--text-main);
        }

        .brand-badge {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-weight: 800;
          color: #fff;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          box-shadow: 0 8px 20px -6px rgba(99, 102, 241, 0.65);
        }

        .nav-pills {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          background: var(--bg-input);
          padding: 4px;
          border-radius: 12px;
          border: 1px solid var(--border-soft);
        }

        .nav-pill {
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-size: 14px;
          font-weight: 600;
          padding: 8px 14px;
          border-radius: 9px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-pill:hover {
          color: var(--text-main);
        }

        .nav-pill.active {
          color: #fff;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          box-shadow: 0 6px 16px -6px rgba(99, 102, 241, 0.7);
        }

        .theme-btn {
          border: 1px solid var(--border-soft);
          background: var(--bg-card);
          color: var(--text-main);
          padding: 8px 13px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.15s ease, border-color 0.2s ease;
        }

        .theme-btn:hover {
          transform: translateY(-1px);
          border-color: var(--accent-primary);
        }

        .container {
          max-width: 1120px;
          margin: 0 auto;
          padding: 26px 20px 0;
        }

        .hero-card {
          background: var(--bg-card);
          border: 1px solid var(--border-soft);
          border-radius: 22px;
          padding: 28px;
          box-shadow: var(--shadow-card);
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 24px;
          align-items: center;
          margin-bottom: 24px;
        }

        @media (max-width: 840px) {
          .hero-card {
            grid-template-columns: 1fr;
            padding: 22px;
          }
        }

        .status-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          background: rgba(16, 185, 129, 0.14);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.3);
          margin-bottom: 12px;
        }

        .theme-light .status-chip {
          color: #059669;
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.22);
        }

        .hero-title {
          margin: 0 0 10px !important;
          font-size: clamp(28px, 4vw, 44px) !important;
          line-height: 1.12 !important;
          letter-spacing: -0.03em !important;
          font-weight: 800 !important;
          color: var(--text-main) !important;
        }

        .gradient-text {
          background: linear-gradient(135deg, #818cf8, #22d3ee);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .theme-light .gradient-text {
          background: linear-gradient(135deg, #4f46e5, #0891b2);
          -webkit-background-clip: text;
          background-clip: text;
        }

        .hero-sub {
          margin: 0 0 18px !important;
          font-size: 15px;
          line-height: 1.6;
          color: var(--text-muted);
          max-width: 60ch;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
        }

        .btn-primary {
          border: none;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          padding: 10px 16px;
          border-radius: 10px;
          cursor: pointer;
          transition: transform 0.15s ease, opacity 0.2s ease;
        }

        .btn-primary:hover {
          transform: translateY(-1px);
          opacity: 0.95;
        }

        .btn-ghost {
          border: 1px solid var(--border-soft);
          background: var(--bg-input);
          color: var(--text-main);
          font-size: 14px;
          font-weight: 600;
          padding: 10px 14px;
          border-radius: 10px;
          cursor: pointer;
          transition: border-color 0.2s ease;
        }

        .btn-ghost:hover {
          border-color: var(--accent-primary);
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .kpi-box {
          background: var(--bg-input);
          border: 1px solid var(--border-soft);
          border-radius: 14px;
          padding: 14px;
        }

        .kpi-label {
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 4px;
        }

        .kpi-value {
          font-size: 22px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
        }

        .section-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 20px;
          align-items: start;
        }

        @media (max-width: 900px) {
          .section-grid {
            grid-template-columns: 1fr;
          }
        }

        .card {
          background: var(--bg-card);
          border: 1px solid var(--border-soft);
          border-radius: 18px;
          padding: 22px;
          box-shadow: var(--shadow-card);
        }

        .card-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }

        .card-title {
          margin: 0 !important;
          font-size: 19px !important;
          font-weight: 700 !important;
          color: var(--text-main) !important;
        }

        .filter-row {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .chip-btn {
          border: 1px solid var(--border-soft);
          background: var(--bg-input);
          color: var(--text-muted);
          font-size: 12px;
          font-weight: 600;
          padding: 6px 11px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .chip-btn.active {
          background: rgba(99, 102, 241, 0.2);
          color: #a5b4fc;
          border-color: rgba(99, 102, 241, 0.55);
        }

        .theme-light .chip-btn.active {
          color: #4338ca;
        }

        .project-list {
          display: grid;
          gap: 12px;
        }

        .project-item {
          padding: 16px;
          border-radius: 14px;
          background: var(--bg-input);
          border: 1px solid var(--border-soft);
          cursor: pointer;
          transition: transform 0.18s ease, border-color 0.2s ease;
        }

        .project-item:hover {
          transform: translateY(-2px);
          border-color: var(--accent-secondary);
        }

        .project-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }

        .project-name {
          font-weight: 700;
          font-size: 16px;
          color: var(--text-main);
        }

        .badge {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 999px;
          background: rgba(6, 182, 212, 0.16);
          color: #22d3ee;
        }

        .theme-light .badge {
          color: #0e7490;
        }

        .tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 10px;
        }

        .tag {
          font-size: 11px;
          padding: 3px 8px;
          border-radius: 6px;
          background: var(--bg-card);
          border: 1px solid var(--border-soft);
          color: var(--text-muted);
        }

        .skill-row {
          margin-bottom: 14px;
        }

        .skill-meta {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 6px;
          color: var(--text-main);
        }

        .bar-track {
          height: 8px;
          border-radius: 999px;
          background: var(--bg-input);
          border: 1px solid var(--border-soft);
          overflow: hidden;
        }

        .bar-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
          transition: width 0.35s ease;
        }

        .input-field,
        .select-field,
        .textarea-field {
          width: 100%;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid var(--border-soft);
          background: var(--bg-input);
          color: var(--text-main);
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .input-field:focus,
        .select-field:focus,
        .textarea-field:focus {
          border-color: var(--accent-primary);
        }

        .form-stack {
          display: grid;
          gap: 10px;
        }

        .attendance-layout {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 22px;
          align-items: center;
        }

        @media (max-width: 780px) {
          .attendance-layout {
            grid-template-columns: 1fr;
          }
        }

        .ring-panel {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          border-radius: 16px;
          background: var(--bg-input);
          border: 1px solid var(--border-soft);
          text-align: center;
        }

        .ring-wrap {
          position: relative;
          width: 140px;
          height: 140px;
          margin-bottom: 14px;
        }

        .ring-center {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .task-form {
          display: grid;
          grid-template-columns: 1fr auto auto auto;
          gap: 10px;
          margin-bottom: 16px;
        }

        @media (max-width: 720px) {
          .task-form {
            grid-template-columns: 1fr;
          }
        }

        .task-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 12px;
          background: var(--bg-input);
          border: 1px solid var(--border-soft);
        }

        .task-left {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .task-check {
          width: 18px;
          height: 18px;
          accent-color: var(--accent-emerald);
          cursor: pointer;
          flex-shrink: 0;
        }

        .priority-pill {
          font-size: 11px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 999px;
        }

        .priority-High {
          background: rgba(244, 63, 94, 0.16);
          color: #fb7185;
        }

        .priority-Medium {
          background: rgba(245, 158, 11, 0.16);
          color: #fbbf24;
        }

        .priority-Low {
          background: rgba(16, 185, 129, 0.16);
          color: #34d399;
        }

        .toast {
          position: fixed;
          bottom: 22px;
          right: 22px;
          z-index: 50;
          padding: 12px 18px;
          border-radius: 12px;
          background: #0f172a;
          color: #f8fafc;
          border: 1px solid rgba(99, 102, 241, 0.5);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
          font-size: 14px;
          font-weight: 600;
        }

        .footer-note {
          margin-top: 28px;
          text-align: center;
          font-size: 13px;
          color: var(--text-muted);
        }
      `}</style>

      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-badge">{(studentName[0] || 'A').toUpperCase()}</div>
            <div>
              <div>{studentName || 'Aakash'}.dev</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>
                React Showcase · {year}
              </div>
            </div>
          </div>

          <nav className="nav-pills" aria-label="Main sections">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'attendance', label: 'Attendance Predictor' },
              { id: 'tasks', label: 'Study Board' },
              { id: 'lab', label: 'React Lab' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-pill ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="theme-btn"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode'}
          </button>
        </div>
      </header>

      <main className="container">
        <section className="hero-card">
          <div>
            <div className="status-chip">
              <span className="pulse-dot" />
              Live React 19 + Vite App · {formattedTime}
            </div>

            <h1 className="hero-title">
              {greeting}, <span className="gradient-text">{studentName || 'Aakash'}</span>
            </h1>

            <p className="hero-sub">
              Welcome to {year}. Built inside a single modular <code>App.jsx</code> file
              demonstrating React state, memoized calculations, interactive forms, SVG
              data visualization, and responsive UI design.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setActiveTab('attendance')}
              >
                Check Attendance ({attendanceStats.currentPct}%)
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setEditingName((v) => !v)}
              >
                {editingName ? 'Done Editing' : 'Personalize Name'}
              </button>
            </div>

            {editingName && (
              <div style={{ marginTop: 12, maxWidth: 280 }}>
                <input
                  className="input-field"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter student or teacher name"
                  aria-label="Student name"
                />
              </div>
            )}
          </div>

          <div className="kpi-grid">
            <div className="kpi-box">
              <div className="kpi-label">Attendance Standing</div>
              <div
                className="kpi-value"
                style={{
                  color: attendanceStats.meetsTarget
                    ? 'var(--accent-emerald)'
                    : 'var(--accent-rose)',
                }}
              >
                {attendanceStats.currentPct}%
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Tasks Completed</div>
              <div className="kpi-value">
                {taskStats.completed}/{taskStats.total}
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Lab Expression (2+3)</div>
              <div className="kpi-value">
                {evalResult.ok ? evalResult.value : '—'}
              </div>
            </div>
            <div className="kpi-box">
              <div className="kpi-label">Academic Year</div>
              <div className="kpi-value">{year}</div>
            </div>
          </div>
        </section>

        {activeTab === 'overview' && (
          <section className="section-grid">
            <div className="card">
              <div className="card-head">
                <h2 className="card-title">Featured Projects</h2>
                <div className="filter-row">
                  {['All', 'React', 'Full-Stack', 'UI/UX'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`chip-btn ${projectFilter === cat ? 'active' : ''}`}
                      onClick={() => setProjectFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="project-list">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="project-item"
                    onClick={() =>
                      setSelectedProject((prev) =>
                        prev?.id === project.id ? null : project,
                      )
                    }
                  >
                    <div className="project-top">
                      <span className="project-name">{project.title}</span>
                      <span className="badge">{project.status}</span>
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.55 }}>
                      {project.summary}
                    </p>
                    {selectedProject?.id === project.id && (
                      <p
                        style={{
                          marginTop: 10,
                          fontSize: 13,
                          color: 'var(--accent-secondary)',
                          fontWeight: 600,
                        }}
                      >
                        Key Highlight: {project.highlight}
                      </p>
                    )}
                    <div className="tag-row">
                      {project.tech.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gap: 20 }}>
              <div className="card">
                <div className="card-head">
                  <h2 className="card-title">Core Competencies</h2>
                </div>
                {SKILLS.map((skill) => (
                  <div key={skill.name} className="skill-row">
                    <div className="skill-meta">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card-head">
                  <h2 className="card-title">Teacher Feedback</h2>
                </div>
                <form className="form-stack" onSubmit={handleContactSubmit}>
                  <input
                    className="input-field"
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                  <input
                    className="input-field"
                    type="email"
                    placeholder="Email Address"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, email: e.target.value }))
                    }
                  />
                  <textarea
                    className="textarea-field"
                    rows={3}
                    placeholder="Share remarks or attendance approval..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, message: e.target.value }))
                    }
                  />
                  <button type="submit" className="btn-primary">
                    Submit Feedback
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'attendance' && (
          <section className="card">
            <div className="card-head">
              <h2 className="card-title">Smart 75% Attendance Predictor</h2>
              <span className="badge">
                {attendanceStats.meetsTarget ? 'On Track' : 'Action Needed'}
              </span>
            </div>

            <div className="attendance-layout">
              <div className="ring-panel">
                <div className="ring-wrap">
                  <svg width="140" height="140" viewBox="0 0 140 140">
                    <circle
                      cx="70"
                      cy="70"
                      r={ringRadius}
                      fill="none"
                      stroke="var(--border-soft)"
                      strokeWidth="12"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r={ringRadius}
                      fill="none"
                      stroke={
                        attendanceStats.meetsTarget
                          ? 'var(--accent-emerald)'
                          : 'var(--accent-rose)'
                      }
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={ringOffset}
                      transform="rotate(-90 70 70)"
                      style={{ transition: 'stroke-dashoffset 0.35s ease' }}
                    />
                  </svg>
                  <div className="ring-center">
                    <span style={{ fontSize: 26, fontWeight: 800 }}>
                      {attendanceStats.currentPct}%
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      Target {targetPct}%
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--text-main)' }}>
                  {attendanceStats.advice}
                </p>

                <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setAttended((a) => a + 1)
                      setTotalClasses((t) => t + 1)
                    }}
                  >
                    +1 Attend Next Class
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setTotalClasses((t) => t + 1)}
                  >
                    +1 Miss Next Class
                  </button>
                </div>
              </div>

              <div className="form-stack">
                <div>
                  <label
                    htmlFor="attended-input"
                    style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}
                  >
                    Classes Attended: {attendanceStats.safeAttended}
                  </label>
                  <input
                    id="attended-input"
                    type="range"
                    min="0"
                    max={Math.max(1, totalClasses)}
                    value={attendanceStats.safeAttended}
                    onChange={(e) => setAttended(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="total-input"
                    style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}
                  >
                    Total Classes Conducted: {totalClasses}
                  </label>
                  <input
                    id="total-input"
                    type="range"
                    min="1"
                    max="150"
                    value={totalClasses}
                    onChange={(e) => {
                      const nextTotal = Number(e.target.value)
                      setTotalClasses(nextTotal)
                      if (attended > nextTotal) setAttended(nextTotal)
                    }}
                    style={{ width: '100%' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="target-input"
                    style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}
                  >
                    Minimum Required Percentage: {targetPct}%
                  </label>
                  <input
                    id="target-input"
                    type="range"
                    min="50"
                    max="95"
                    value={targetPct}
                    onChange={(e) => setTargetPct(Number(e.target.value))}
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'tasks' && (
          <section className="card">
            <div className="card-head">
              <div>
                <h2 className="card-title">Study & Submission Board</h2>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
                  Progress: {taskStats.completed} of {taskStats.total} done ({taskStats.pct}%)
                </div>
              </div>
              <div className="filter-row">
                {['All', 'Active', 'Completed'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`chip-btn ${taskFilter === status ? 'active' : ''}`}
                    onClick={() => setTaskFilter(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="bar-track" style={{ marginBottom: 16 }}>
              <div className="bar-fill" style={{ width: `${taskStats.pct}%` }} />
            </div>

            <form className="task-form" onSubmit={handleAddTask}>
              <input
                className="input-field"
                placeholder="Add a new study task or assignment..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
              />
              <select
                className="select-field"
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value)}
                aria-label="Category"
              >
                <option value="Assignment">Assignment</option>
                <option value="Project">Project</option>
                <option value="Practice">Practice</option>
              </select>
              <select
                className="select-field"
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value)}
                aria-label="Priority"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <button type="submit" className="btn-primary">
                Add Task
              </button>
            </form>

            <div style={{ marginBottom: 14 }}>
              <input
                className="input-field"
                placeholder="Search tasks..."
                value={taskSearch}
                onChange={(e) => setTaskSearch(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {visibleTasks.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                  No matching tasks found.
                </p>
              ) : (
                visibleTasks.map((task) => (
                  <div key={task.id} className="task-row">
                    <div className="task-left">
                      <input
                        type="checkbox"
                        className="task-check"
                        checked={task.done}
                        onChange={() => handleToggleTask(task.id)}
                        aria-label={`Mark ${task.title} complete`}
                      />
                      <div>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: 14,
                            textDecoration: task.done ? 'line-through' : 'none',
                            color: task.done ? 'var(--text-muted)' : 'var(--text-main)',
                          }}
                        >
                          {task.title}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          {task.category}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className={`priority-pill priority-${task.priority}`}>
                        {task.priority}
                      </span>
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ padding: '6px 10px', fontSize: 12 }}
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {activeTab === 'lab' && (
          <section className="section-grid">
            <div className="card">
              <div className="card-head">
                <h2 className="card-title">Interactive State Counter</h2>
                <span className="badge">useState Demo</span>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>
                Upgraded from the starter counter with configurable step size and reset.
              </p>

              <div
                style={{
                  fontSize: 48,
                  fontWeight: 800,
                  marginBottom: 16,
                  color: 'var(--text-main)',
                }}
              >
                {count}
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setCount((c) => c - step)}
                >
                  - {step}
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setCount((c) => c + step)}
                >
                  + {step}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setCount(0)}
                >
                  Reset
                </button>
              </div>

              <div className="filter-row">
                {[1, 5, 10].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`chip-btn ${step === s ? 'active' : ''}`}
                    onClick={() => setStep(s)}
                  >
                    Step {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-head">
                <h2 className="card-title">Live Expression Evaluator</h2>
                <span className="badge">Safe Parser</span>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 14 }}>
                Inspired by <code>2 + 3 = 5</code> — evaluate any arithmetic expression live:
              </p>
              <input
                className="input-field"
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
                placeholder="Try (12 + 8) * 3 / 4"
                aria-label="Arithmetic expression"
              />
              <div
                style={{
                  marginTop: 16,
                  padding: 16,
                  borderRadius: 12,
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-soft)',
                }}
              >
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Result</div>
                {evalResult.ok ? (
                  <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--accent-emerald)' }}>
                    {expression} = {evalResult.value}
                  </div>
                ) : (
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent-rose)' }}>
                    {evalResult.error}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        <footer className="footer-note">
          Built by {studentName || 'Aakash'} · {year} · Deployed with Vite + GitHub + Vercel
        </footer>
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default App
