import { useCallback, useEffect, useMemo, useState } from 'react'

const DIFFICULTIES = {
  facil: {
    id: 'facil',
    label: 'Fácil',
    size: 8,
    pointsPerWord: 20,
    allowReverse: false,
    allowDiagonal: false,
    words: ['RESPETO', 'EQUIDAD', 'EMPATIA', 'LIBERTAD'],
  },
  medio: {
    id: 'medio',
    label: 'Medio',
    size: 10,
    pointsPerWord: 30,
    allowReverse: false,
    allowDiagonal: true,
    words: ['IGUALDAD', 'RESPETO', 'EQUIDAD', 'LIBERTAD', 'EMPATIA', 'DERECHOS'],
  },
  dificil: {
    id: 'dificil',
    label: 'Difícil',
    size: 12,
    pointsPerWord: 40,
    allowReverse: true,
    allowDiagonal: true,
    words: ['IGUALDAD', 'RESPETO', 'EQUIDAD', 'LIBERTAD', 'EMPATIA', 'DERECHOS', 'INCLUSION'],
  },
}

const ALPHABET = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'

function generateWordSearch(config) {
  const { size, words, allowDiagonal, allowReverse } = config
  const grid = Array.from({ length: size }, () => Array(size).fill(''))
  const directions = [
    [0, 1],  // horizontal
    [1, 0],  // vertical
  ]
  if (allowDiagonal) {
    directions.push([1, 1], [1, -1])
  }
  if (allowReverse) {
    directions.push([0, -1], [-1, 0])
    if (allowDiagonal) {
      directions.push([-1, -1], [-1, 1])
    }
  }

  const placedWords = []

  for (const word of words) {
    let placed = false
    for (let attempt = 0; attempt < 250 && !placed; attempt++) {
      const [dr, dc] = directions[Math.floor(Math.random() * directions.length)]
      const r0 = Math.floor(Math.random() * size)
      const c0 = Math.floor(Math.random() * size)
      const rEnd = r0 + dr * (word.length - 1)
      const cEnd = c0 + dc * (word.length - 1)

      if (rEnd < 0 || rEnd >= size || cEnd < 0 || cEnd >= size) continue

      let canPlace = true
      for (let i = 0; i < word.length; i++) {
        const r = r0 + dr * i
        const c = c0 + dc * i
        if (grid[r][c] !== '' && grid[r][c] !== word[i]) {
          canPlace = false
          break
        }
      }

      if (canPlace) {
        for (let i = 0; i < word.length; i++) {
          grid[r0 + dr * i][c0 + dc * i] = word[i]
        }
        placedWords.push(word)
        placed = true
      }
    }
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
      }
    }
  }

  return { grid, placedWords }
}

function getLineCells(start, end) {
  if (!start || !end) return []
  const dr = end.r - start.r
  const dc = end.c - start.c
  const steps = Math.max(Math.abs(dr), Math.abs(dc))
  if (steps === 0) return [`${start.r}-${start.c}`]

  const isHorizontal = dr === 0
  const isVertical = dc === 0
  const isDiagonal = Math.abs(dr) === Math.abs(dc)
  if (!isHorizontal && !isVertical && !isDiagonal) return []

  const stepR = dr === 0 ? 0 : dr / Math.abs(dr)
  const stepC = dc === 0 ? 0 : dc / Math.abs(dc)
  const cells = []
  for (let i = 0; i <= steps; i++) {
    cells.push(`${start.r + stepR * i}-${start.c + stepC * i}`)
  }
  return cells
}

export default function SopaDeLetrasVioleta() {
  const [difficultyKey, setDifficultyKey] = useState('facil')
  const [puzzle, setPuzzle] = useState(() => generateWordSearch(DIFFICULTIES.facil))
  const [foundWords, setFoundWords] = useState([])
  const [foundCells, setFoundCells] = useState(() => new Set())
  const [score, setScore] = useState(0)

  const [isDragging, setIsDragging] = useState(false)
  const [startCell, setStartCell] = useState(null)
  const [endCell, setEndCell] = useState(null)

  const config = DIFFICULTIES[difficultyKey]

  const resetBoard = useCallback((nextKey = difficultyKey) => {
    const nextCfg = DIFFICULTIES[nextKey]
    setDifficultyKey(nextKey)
    setPuzzle(generateWordSearch(nextCfg))
    setFoundWords([])
    setFoundCells(new Set())
    setScore(0)
    setIsDragging(false)
    setStartCell(null)
    setEndCell(null)
  }, [difficultyKey])

  const activeSelection = useMemo(() => {
    return getLineCells(startCell, endCell)
  }, [startCell, endCell])

  const activeSet = useMemo(() => new Set(activeSelection), [activeSelection])

  const commitSelection = useCallback(() => {
    if (!startCell || !endCell) {
      setIsDragging(false)
      setStartCell(null)
      setEndCell(null)
      return
    }

    const cells = getLineCells(startCell, endCell)
    if (cells.length >= 2) {
      const word = cells
        .map((key) => {
          const [r, c] = key.split('-').map(Number)
          return puzzle.grid[r][c]
        })
        .join('')
      const reversed = word.split('').reverse().join('')

      const matched = puzzle.placedWords.find(
        (w) => !foundWords.includes(w) && (w === word || w === reversed)
      )

      if (matched) {
        setFoundWords((prev) => [...prev, matched])
        setFoundCells((prev) => {
          const next = new Set(prev)
          cells.forEach((k) => next.add(k))
          return next
        })
        setScore((s) => s + config.pointsPerWord)
      }
    }

    setIsDragging(false)
    setStartCell(null)
    setEndCell(null)
  }, [startCell, endCell, puzzle, foundWords, config.pointsPerWord])

  useEffect(() => {
    const onPointerUp = () => {
      if (isDragging) commitSelection()
    }
    window.addEventListener('pointerup', onPointerUp)
    return () => window.removeEventListener('pointerup', onPointerUp)
  }, [isDragging, commitSelection])

  const handleTouchMove = (e) => {
    if (!isDragging || !e.touches[0]) return
    const el = document.elementFromPoint(e.touches[0].clientX, e.touches[0].clientY)
    if (el && el.dataset && el.dataset.row !== undefined && el.dataset.col !== undefined) {
      setEndCell({ r: Number(el.dataset.row), c: Number(el.dataset.col) })
    }
  }

  const allFound = foundWords.length === puzzle.placedWords.length && puzzle.placedWords.length > 0
  const progressPct = puzzle.placedWords.length
    ? Math.round((foundWords.length / puzzle.placedWords.length) * 100)
    : 0

  const nextDifficulty =
    difficultyKey === 'facil' ? 'medio' : difficultyKey === 'medio' ? 'dificil' : null

  return (
    <div className="glass-card game-shell reveal">
      {/* Selector de dificultad y HUD */}
      <div className="sopa-top-bar">
        <div className="sopa-diff-group" role="group" aria-label="Nivel de dificultad">
          {Object.values(DIFFICULTIES).map((d) => (
            <button
              key={d.id}
              type="button"
              className={`sopa-diff-btn ${difficultyKey === d.id ? 'active' : ''}`}
              onClick={() => resetBoard(d.id)}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="sopa-hud-stats">
          <span>
            Palabras: <strong>{foundWords.length}/{puzzle.placedWords.length}</strong>
          </span>
          <span>
            Puntaje: <strong style={{ color: 'var(--purple-main)' }}>{score}</strong> pts
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-xs"
            onClick={() => resetBoard(difficultyKey)}
          >
            🔄 Reiniciar
          </button>
        </div>
      </div>

      <div className="prog-track">
        <div className="prog-fill" style={{ width: `${progressPct}%` }} />
      </div>

      {!allFound ? (
        <div className="sopa-layout">
          {/* Tablero */}
          <div
            className="sopa-grid"
            style={{ gridTemplateColumns: `repeat(${config.size}, minmax(0, 1fr))` }}
            onTouchMove={handleTouchMove}
          >
            {puzzle.grid.map((row, r) =>
              row.map((letter, c) => {
                const key = `${r}-${c}`
                const isFound = foundCells.has(key)
                const isActive = activeSet.has(key)
                return (
                  <button
                    key={key}
                    type="button"
                    data-row={r}
                    data-col={c}
                    className={`sopa-cell ${isFound ? 'found' : ''} ${isActive ? 'active' : ''}`}
                    onPointerDown={(e) => {
                      e.preventDefault()
                      setIsDragging(true)
                      setStartCell({ r, c })
                      setEndCell({ r, c })
                    }}
                    onPointerEnter={() => {
                      if (isDragging) setEndCell({ r, c })
                    }}
                    aria-label={`Fila ${r + 1} columna ${c + 1} letra ${letter}`}
                  >
                    {letter}
                  </button>
                )
              })
            )}
          </div>

          {/* Lista de palabras */}
          <div className="sopa-words-panel">
            <h4>Palabras por encontrar</h4>
            <p className="sopa-hint">
              Arrastra el dedo o el mouse en línea recta (horizontal, vertical o diagonal según el nivel) para seleccionar cada palabra.
            </p>
            <ul className="sopa-word-list">
              {puzzle.placedWords.map((word) => {
                const done = foundWords.includes(word)
                return (
                  <li key={word} className={`sopa-word-pill ${done ? 'done' : ''}`}>
                    {done ? `✓ ${word}` : word}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      ) : (
        <div className="victory">
          <div className="medal-float" aria-hidden="true">
            <svg width="108" height="108" viewBox="0 0 120 120">
              <defs>
                <linearGradient id="mgSopa" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffd54f" />
                  <stop offset="100%" stopColor="#ff8f00" />
                </linearGradient>
                <linearGradient id="rgSopa" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5c3d99" />
                  <stop offset="100%" stopColor="#4a8fe7" />
                </linearGradient>
              </defs>
              <polygon points="38,8 56,8 64,46 46,46" fill="url(#rgSopa)" />
              <polygon points="82,8 64,8 56,46 74,46" fill="url(#rgSopa)" />
              <circle cx="60" cy="72" r="36" fill="url(#mgSopa)" stroke="#fff8e1" strokeWidth="4" />
              <polygon points="60,52 65,64 78,65 68,74 71,87 60,80 49,87 52,74 42,65 55,64" fill="#fff" />
            </svg>
          </div>
          <span className="pill-badge">🏅 ¡Sopa de Letras Completada!</span>
          <h3 style={{ fontSize: '1.65rem', color: 'var(--purple-deep)', margin: '0.6rem 0' }}>
            ¡Felicitaciones! Encontraste todas las palabras
          </h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '580px', margin: '0 auto 1.3rem' }}>
            Completaste el nivel <strong>{config.label}</strong> de <strong>Sopa de Letras Violeta</strong> con{' '}
            <strong style={{ color: 'var(--purple-main)' }}>{score}</strong> puntos. Promover el respeto, la equidad y la inclusión construye universidades más seguras en Iquitos.
          </p>
          <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {nextDifficulty && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => resetBoard(nextDifficulty)}
              >
                Subir a nivel {DIFFICULTIES[nextDifficulty].label} →
              </button>
            )}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => resetBoard(difficultyKey)}
            >
              🔄 Volver a jugar este nivel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

