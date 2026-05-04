// ─── Question ─────────────────────────────────────────────
export interface Question {
  q:           string    // question text
  options:     string[]  // 4 answer choices
  answer:      number    // index of correct answer (0=A 1=B 2=C 3=D)
  explanation: string    // shown after student answers
}

// ─── Quiz ─────────────────────────────────────────────────
export interface Quiz {
  id:          string
  curriculum:  'national' | 'cambridge'
  unit:        string      // e.g. "Unit 1 — Data Representation"
  lesson:      string      // e.g. "Binary & Number Systems"
  set_label:   string      // e.g. "Set A" or "Set B"
  title:       string      // full display title (auto-built or custom)
  difficulty:  'Easy' | 'Medium' | 'Hard'
  time_min:    number
  questions:   Question[]
  is_active:   boolean
  created_at:  string
}

// ─── Rankings ─────────────────────────────────────────────
export interface RankingEntry {
  id:           number
  student_name: string
  avatar:       string
  score:        number
  total:        number
  pct:          number
  quiz_id:      string
  quiz_title:   string
  curriculum:   string
  unit:         string
  attempted_at: string
}

// ─── Score submission ──────────────────────────────────────
export interface ScoreSubmission {
  name:   string
  avatar: string
  score:  number
  total:  number
  pct:    number
  quiz:   Quiz
}