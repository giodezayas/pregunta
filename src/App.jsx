import { useState, useRef } from 'react'
import './App.css'

const INTRO_STEPS = [
  {
    text: "Lorena Monduy Esquivel...",
    subtext: "💕",
    emoji: "✨"
  },
  {
    text: "Hay algo que llevo tiempo queriendo decirte...",
    subtext: "",
    emoji: "💭"
  },
  {
    text: "Desde que te conocí, mi vida cambió por completo.",
    subtext: "Todo tiene más sentido contigo.",
    emoji: "🌅"
  },
  {
    text: "Tu sonrisa, tu forma de ser, cada momento a tu lado...",
    subtext: "Todo en ti me hace feliz.",
    emoji: "🥰"
  },
  {
    text: "Y hoy, en este día tan especial...",
    subtext: "quiero hacerte una pregunta.",
    emoji: "💝"
  },
  {
    text: "¿Estás lista?",
    subtext: "Respira hondo... 😊",
    emoji: "💕"
  }
]

function App() {
  const [step, setStep] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showNoOption, setShowNoOption] = useState(false)
  const [noAttempts, setNoAttempts] = useState(0)
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  const isIntro = step < INTRO_STEPS.length
  const currentIntro = INTRO_STEPS[step]

  const handleNext = () => {
    if (step < INTRO_STEPS.length - 1) {
      setStep(step + 1)
    } else {
      setStep(INTRO_STEPS.length) // Ir a la pregunta
    }
  }

  const handleYes = () => {
    setShowSuccess(true)
  }

  const moveNoButton = () => {
    if (showSuccess || showNoOption) return
    
    const container = containerRef.current
    if (!container) return

    const newAttempts = noAttempts + 1
    setNoAttempts(newAttempts)

    if (newAttempts >= 5) {
      setShowNoOption(true)
      return
    }

    const rect = container.getBoundingClientRect()
    const maxX = Math.max(50, rect.width - 140)
    const maxY = Math.max(50, rect.height - 60)
    
    const randomX = (Math.random() - 0.5) * maxX * 1.2
    const randomY = (Math.random() - 0.5) * maxY * 1.2

    setNoButtonPos({ x: randomX, y: randomY })
  }

  const handleNoClick = (e) => {
    e.preventDefault()
    moveNoButton()
  }

  return (
    <div className="app">
      <div className="hearts-bg">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="heart-float" style={{ '--i': i }}>❤️</span>
        ))}
      </div>

      {showSuccess ? (
        <div className="success-screen">
          <div className="success-content">
            <h1 className="success-title">¡Sabía que dirías que sí! 💕</h1>
            <p className="success-text">Lorena, serás mi San Valentín más especial.</p>
            <p className="success-sub">¡Te amo! 💘</p>
          </div>
        </div>
      ) : showNoOption ? (
        <div className="no-option-screen">
          <div className="no-option-content">
            <h2>😏 ¿Ves?</h2>
            <p>¡No tienes opción Lorena!</p>
            <p className="no-option-sub">El universo conspiró para que seas mi San Valentín</p>
            <button className="btn-sí btn-final" onClick={handleYes}>
              Está bien, SÍ 💕
            </button>
          </div>
        </div>
      ) : isIntro ? (
        <div className={`intro-screen step-${step}`} key={step}>
          <div className="intro-content">
            <span className="intro-emoji">{currentIntro.emoji}</span>
            <h2 className="intro-text">{currentIntro.text}</h2>
            {currentIntro.subtext && (
              <p className="intro-subtext">{currentIntro.subtext}</p>
            )}
            <button className="btn-continuar" onClick={handleNext}>
              {step === INTRO_STEPS.length - 1 ? "¡Sí, estoy lista! 💕" : "Continuar →"}
            </button>
            <span className="step-indicator">
              {step + 1} / {INTRO_STEPS.length}
            </span>
          </div>
        </div>
      ) : (
        <div className="container" ref={containerRef}>
          <h1 className="title">Lorena Monduy Esquivel</h1>
          <p className="question">¿Quieres ser mi San Valentín? 💕</p>
          
          <div className="buttons-wrapper">
            <button 
              className="btn-sí"
              onClick={handleYes}
            >
              ¡Sí! 💖
            </button>
            <button
              className="btn-no"
              style={{ transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)` }}
              onMouseEnter={moveNoButton}
              onTouchStart={(e) => { e.preventDefault(); moveNoButton(); }}
              onClick={handleNoClick}
            >
              No... 😅
            </button>
          </div>
          
          {noAttempts > 0 && noAttempts < 5 && (
            <p className="attempt-hint">Intento {noAttempts} de 5... 🤭</p>
          )}
        </div>
      )}
    </div>
  )
}

export default App
