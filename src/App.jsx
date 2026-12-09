import { useState } from 'react'

function App() {
  const year = 2026
  const [name, setName] = useState('Aakash')
  const [darkMode, setDarkMode] = useState(true)

  // 1. Simple Counter
  const [count, setCount] = useState(0)

  // 2. Simple Attendance Calculator
  const [attended, setAttended] = useState(38)
  const [totalClasses, setTotalClasses] = useState(46)
  const percentage =
    totalClasses > 0 ? Math.round((attended / totalClasses) * 100) : 0
  const isSafe = percentage >= 75

  // 3. Simple Two-Number Calculator
  const [num1, setNum1] = useState(2)
  const [num2, setNum2] = useState(3)
  const [operator, setOperator] = useState('+')

  let answer = 0
  if (operator === '+') answer = num1 + num2
  else if (operator === '-') answer = num1 - num2
  else if (operator === '*') answer = num1 * num2
  else if (operator === '/') answer = num2 !== 0 ? (num1 / num2).toFixed(2) : 'Error'

  // 4. Simple Study To-Do List
  const [taskInput, setTaskInput] = useState('')
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Build React app in App.jsx', done: true },
    { id: 2, text: 'Push code to GitHub', done: true },
    { id: 3, text: 'Show live Vercel website to teacher', done: false },
  ])

  function addTask(e) {
    e.preventDefault()
    if (!taskInput.trim()) return
    setTasks([...tasks, { id: Date.now(), text: taskInput, done: false }])
    setTaskInput('')
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const pageStyle = {
    minHeight: '100vh',
    padding: '28px 18px',
    background: darkMode
      ? 'linear-gradient(135deg, #0f172a, #1e1b4b)'
      : 'linear-gradient(135deg, #f8fafc, #e0e7ff)',
    color: darkMode ? '#f8fafc' : '#0f172a',
    fontFamily: 'system-ui, sans-serif',
  }

  const cardStyle = {
    background: darkMode ? 'rgba(30, 41, 59, 0.85)' : '#ffffff',
    border: darkMode ? '1px solid #334155' : '1px solid #cbd5e1',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
  }

  const inputStyle = {
    padding: '8px 12px',
    borderRadius: '8px',
    border: darkMode ? '1px solid #475569' : '1px solid #cbd5e1',
    background: darkMode ? '#0f172a' : '#f8fafc',
    color: darkMode ? '#f8fafc' : '#0f172a',
    fontSize: '14px',
  }

  const buttonStyle = {
    padding: '8px 14px',
    borderRadius: '8px',
    border: 'none',
    background: '#6366f1',
    color: '#ffffff',
    fontWeight: '600',
    cursor: 'pointer',
  }

  return (
    <div style={pageStyle}>
      <style>{`
        #root {
          width: 100% !important;
          max-width: 100% !important;
          border-inline: none !important;
          text-align: left !important;
        }
        .grid-box {
          max-width: 960px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 18px;
        }
      `}</style>

      <div style={{ maxWidth: '960px', margin: '0 auto 20px' }}>
        <div
          style={{
            ...cardStyle,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
          }}
        >
          <div>
            <h1 style={{ margin: '0 0 6px', fontSize: '32px', color: 'inherit' }}>
              Hello, {name || 'Aakash'} 👋
            </h1>
            <p style={{ margin: 0, opacity: 0.8 }}>
              Welcome to {year} · Simple React Dashboard
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              style={inputStyle}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
            <button
              type="button"
              style={buttonStyle}
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? '☀ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid-box">
        {/* Card 1: Attendance Checker */}
        <div style={cardStyle}>
          <h2 style={{ margin: '0 0 12px', color: 'inherit' }}>
            📊 Attendance Checker
          </h2>
          <div style={{ display: 'grid', gap: '10px', marginBottom: '14px' }}>
            <label>
              Classes Attended:{' '}
              <input
                type="number"
                min="0"
                style={{ ...inputStyle, width: '80px' }}
                value={attended}
                onChange={(e) => setAttended(Number(e.target.value))}
              />
            </label>
            <label>
              Total Classes:{' '}
              <input
                type="number"
                min="1"
                style={{ ...inputStyle, width: '80px' }}
                value={totalClasses}
                onChange={(e) => setTotalClasses(Number(e.target.value))}
              />
            </label>
          </div>

          <div
            style={{
              height: '12px',
              borderRadius: '999px',
              background: darkMode ? '#0f172a' : '#e2e8f0',
              overflow: 'hidden',
              marginBottom: '10px',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${Math.min(100, percentage)}%`,
                background: isSafe ? '#10b981' : '#ef4444',
                transition: 'width 0.3s ease',
              }}
            />
          </div>

          <p style={{ margin: 0, fontWeight: '700', color: isSafe ? '#10b981' : '#ef4444' }}>
            {percentage}% — {isSafe ? 'Safe (75%+ Met)' : 'Below 75% Target'}
          </p>
        </div>

        {/* Card 2: Counter + Calculator */}
        <div style={cardStyle}>
          <h2 style={{ margin: '0 0 12px', color: 'inherit' }}>
            🧮 Counter & Calculator
          </h2>
          <p style={{ margin: '0 0 10px' }}>
            Count: <strong>{count}</strong>
          </p>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '18px' }}>
            <button type="button" style={buttonStyle} onClick={() => setCount(count + 1)}>
              +1
            </button>
            <button type="button" style={buttonStyle} onClick={() => setCount(count - 1)}>
              -1
            </button>
            <button
              type="button"
              style={{ ...buttonStyle, background: '#64748b' }}
              onClick={() => setCount(0)}
            >
              Reset
            </button>
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="number"
              style={{ ...inputStyle, width: '70px' }}
              value={num1}
              onChange={(e) => setNum1(Number(e.target.value))}
            />
            <select
              style={inputStyle}
              value={operator}
              onChange={(e) => setOperator(e.target.value)}
            >
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>
            <input
              type="number"
              style={{ ...inputStyle, width: '70px' }}
              value={num2}
              onChange={(e) => setNum2(Number(e.target.value))}
            />
            <strong>= {answer}</strong>
          </div>
        </div>

        {/* Card 3: Study To-Do List */}
        <div style={{ ...cardStyle, gridColumn: '1 / -1' }}>
          <h2 style={{ margin: '0 0 12px', color: 'inherit' }}>
            ✅ Study To-Do List ({tasks.filter((t) => t.done).length}/{tasks.length})
          </h2>

          <form onSubmit={addTask} style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
            <input
              style={{ ...inputStyle, flex: 1 }}
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="Write a task..."
            />
            <button type="submit" style={buttonStyle}>
              Add
            </button>
          </form>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
            {tasks.map((task) => (
              <li
                key={task.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: darkMode ? '#0f172a' : '#f1f5f9',
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
                    {task.text}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  style={{ ...buttonStyle, background: '#ef4444', padding: '5px 10px' }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
