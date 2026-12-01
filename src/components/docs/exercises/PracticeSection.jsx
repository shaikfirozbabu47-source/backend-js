import { useState } from 'react'
import { Check, ClipboardCheck } from 'lucide-react'
import CodeBlock from '../CodeBlock'
import {
  DIFFICULTY_LABELS,
  EXERCISE_DIFFICULTIES,
  EXERCISE_TYPE_LABELS,
} from '../../../content/exercises/schema'
import SolutionReveal from './SolutionReveal'

const ANSWER_LABELS = {
  'multiple-choice': 'Correct answer',
  'predict-output': 'Expected output',
  'find-the-error': "What's wrong",
  coding: 'Solution',
}

function MultipleChoice({ exercise, revealed }) {
  const [selectedId, setSelectedId] = useState('')

  return (
    <fieldset className="mt-3 space-y-2" disabled={revealed}>
      <legend className="sr-only">Answer choices</legend>
      {exercise.choices.map((choice) => {
        const selected = selectedId === choice.id
        const correct = revealed && choice.id === exercise.correctChoiceId
        const incorrect = revealed && selected && !correct

        return (
          <label
            key={choice.id}
            className={`flex cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2 text-sm leading-relaxed ${
              correct
                ? 'border-accent bg-accent-subtle text-primary'
                : incorrect
                  ? 'border-line-strong bg-subtle text-secondary'
                  : selected
                    ? 'border-line-strong bg-surface text-primary'
                    : 'border-line bg-page text-secondary hover:border-line-strong'
            } ${revealed ? 'cursor-default' : ''}`}
          >
            <input
              type="radio"
              name={exercise.id}
              value={choice.id}
              checked={selected}
              onChange={() => setSelectedId(choice.id)}
              className="mt-1 accent-emerald-600"
            />
            <span className="min-w-0 flex-1">{choice.label}</span>
            {correct && (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent-text">
                <Check className="h-3.5 w-3.5" />
                Correct
              </span>
            )}
          </label>
        )
      })}
    </fieldset>
  )
}

function ExerciseCard({ exercise }) {
  const [revealed, setRevealed] = useState(false)

  return (
    <article className="rounded-lg border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded border border-line bg-page px-2 py-0.5 text-xs font-medium text-secondary">
          {EXERCISE_TYPE_LABELS[exercise.type] || exercise.type}
        </span>
        <span className="rounded border border-line bg-page px-2 py-0.5 text-xs font-medium capitalize text-muted">
          {DIFFICULTY_LABELS[exercise.difficulty] || exercise.difficulty}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-primary">{exercise.prompt}</p>

      {exercise.code && (
        <div className="[&>div]:my-3">
          <CodeBlock code={exercise.code} language={exercise.language || 'javascript'} />
        </div>
      )}

      {exercise.type === 'multiple-choice' && (
        <MultipleChoice exercise={exercise} revealed={revealed} />
      )}

      <SolutionReveal
        answer={exercise.answer}
        answerLanguage={exercise.answerLanguage}
        answerLabel={ANSWER_LABELS[exercise.type] || 'Answer'}
        fix={exercise.fix}
        fixLanguage={exercise.fixLanguage}
        explanation={exercise.explanation}
        onToggle={setRevealed}
      />
    </article>
  )
}

function PracticeSection({ exercises = [] }) {
  if (exercises.length === 0) {
    return null
  }

  const groups = EXERCISE_DIFFICULTIES.map((difficulty) => ({
    difficulty,
    items: exercises.filter((exercise) => exercise.difficulty === difficulty),
  })).filter((group) => group.items.length > 0)

  return (
    <section className="mt-12 scroll-mt-20 border-t border-line pt-8" aria-labelledby="practice">
      <div className="mb-5 flex items-start gap-2.5">
        <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
        <div>
          <h2 id="practice" className="text-xl font-semibold tracking-tight text-primary">
            Practice
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Work through the questions first. Solutions and explanations stay hidden until you reveal them.
          </p>
        </div>
      </div>

      <div data-toc-ignore className="space-y-8">
        {groups.map((group) => (
          <div key={group.difficulty} className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
              {DIFFICULTY_LABELS[group.difficulty]}
            </h3>
            <div className="space-y-3">
              {group.items.map((exercise) => (
                <ExerciseCard key={exercise.id} exercise={exercise} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PracticeSection
