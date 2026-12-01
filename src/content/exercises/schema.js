export const EXERCISE_TYPES = [
  'multiple-choice',
  'predict-output',
  'find-the-error',
  'coding',
]

export const EXERCISE_DIFFICULTIES = ['beginner', 'intermediate', 'advanced']

export const EXERCISE_TYPE_LABELS = {
  'multiple-choice': 'Multiple choice',
  'predict-output': 'Predict the output',
  'find-the-error': 'Find the error',
  coding: 'Coding challenge',
}

export const DIFFICULTY_LABELS = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

function clean(value) {
  return String(value || '').replace(/\r\n/g, '\n').trim()
}

function normalizeChoices(choices) {
  if (!Array.isArray(choices)) {
    return []
  }

  return choices
    .map((choice) => ({
      id: clean(choice?.id),
      label: clean(choice?.label),
    }))
    .filter((choice) => choice.id && choice.label)
}

export function choice({
  id,
  prompt,
  options,
  correct,
  explanation,
  difficulty = 'beginner',
}) {
  const choices = options.map((label, index) => ({
    id: String.fromCharCode(97 + index),
    label: clean(label),
  }))
  const correctChoiceId =
    typeof correct === 'number' ? choices[correct]?.id || '' : clean(correct)
  const answer = choices.find((item) => item.id === correctChoiceId)?.label || ''

  return {
    id,
    type: 'multiple-choice',
    difficulty,
    prompt,
    choices,
    correctChoiceId,
    answer,
    explanation,
  }
}

export function predict({
  id,
  prompt,
  code,
  language = 'javascript',
  answer,
  explanation,
  difficulty = 'intermediate',
}) {
  return {
    id,
    type: 'predict-output',
    difficulty,
    prompt,
    code,
    language,
    answer,
    explanation,
  }
}

export function bug({
  id,
  prompt,
  code,
  language = 'javascript',
  answer,
  fix,
  fixLanguage,
  explanation,
  difficulty = 'intermediate',
}) {
  return {
    id,
    type: 'find-the-error',
    difficulty,
    prompt,
    code,
    language,
    answer,
    fix,
    fixLanguage: fixLanguage || language,
    explanation,
  }
}

export function coding({
  id,
  prompt,
  code,
  language = 'javascript',
  answer,
  explanation,
  difficulty = 'advanced',
}) {
  return {
    id,
    type: 'coding',
    difficulty,
    prompt,
    code,
    language,
    answer,
    answerLanguage: language,
    explanation,
  }
}

export function normalizeExercise(raw, source = '') {
  if (!raw || typeof raw !== 'object') {
    return null
  }

  const type = clean(raw.type)
  const difficulty = clean(raw.difficulty).toLowerCase()
  const exercise = {
    id: clean(raw.id),
    type,
    difficulty,
    prompt: clean(raw.prompt),
    choices: normalizeChoices(raw.choices),
    correctChoiceId: clean(raw.correctChoiceId),
    code: clean(raw.code),
    language: clean(raw.language).toLowerCase(),
    answer: clean(raw.answer),
    answerLanguage: clean(raw.answerLanguage).toLowerCase(),
    fix: clean(raw.fix),
    fixLanguage: clean(raw.fixLanguage).toLowerCase(),
    explanation: clean(raw.explanation),
  }

  const problems = []

  if (!exercise.id) problems.push('id')
  if (!EXERCISE_TYPES.includes(exercise.type)) problems.push('type')
  if (!EXERCISE_DIFFICULTIES.includes(exercise.difficulty)) problems.push('difficulty')
  if (!exercise.prompt) problems.push('prompt')
  if (!exercise.answer) problems.push('answer')
  if (!exercise.explanation) problems.push('explanation')

  if (exercise.type === 'multiple-choice') {
    if (exercise.choices.length < 2) problems.push('choices')
    if (!exercise.choices.some((item) => item.id === exercise.correctChoiceId)) {
      problems.push('correctChoiceId')
    }
  }

  if (
    (exercise.type === 'predict-output' || exercise.type === 'find-the-error') &&
    !exercise.code
  ) {
    problems.push('code')
  }

  if (problems.length > 0) {
    if (import.meta.env?.DEV) {
      console.warn(
        `[exercises] Invalid exercise "${exercise.id || '(missing id)'}" in ${source}: ${problems.join(', ')}`,
      )
    }
    return null
  }

  return exercise
}

export function normalizeExerciseSet(exercises, source = '') {
  const normalized = (Array.isArray(exercises) ? exercises : [])
    .map((exercise) => normalizeExercise(exercise, source))
    .filter(Boolean)

  if (import.meta.env?.DEV) {
    const types = new Set(normalized.map((exercise) => exercise.type))
    const difficulties = new Set(normalized.map((exercise) => exercise.difficulty))
    const missingTypes = EXERCISE_TYPES.filter((type) => !types.has(type))
    const missingDifficulties = EXERCISE_DIFFICULTIES.filter(
      (difficulty) => !difficulties.has(difficulty),
    )

    if (missingTypes.length > 0 || missingDifficulties.length > 0) {
      console.warn(
        `[exercises] Incomplete set in ${source}. Missing types: ${missingTypes.join(', ') || 'none'}. Missing difficulties: ${missingDifficulties.join(', ') || 'none'}.`,
      )
    }
  }

  return normalized
}
