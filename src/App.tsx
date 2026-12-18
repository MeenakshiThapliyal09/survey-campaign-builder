import { useRef, useState } from 'react'

type EditorTab = 'content' | 'styling'
type QuestionOption = { id: number; value: string }
type QuestionData = {
  id: number
  title: string
  description: string
  options: QuestionOption[]
}

function EditorTabs({ activeTab, onTabChange }: {
  activeTab: EditorTab
  onTabChange: (tab: EditorTab) => void
}) {
  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'content', label: 'Content' },
    { id: 'styling', label: 'Styling' },
  ]

  return (
    <div className="flex gap-6 border-b border-slate-200" role="tablist" aria-label="Editor sections">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id

        return (
          <button
            key={tab.id}
            id={`${tab.id}-tab`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls="editor-panel"
            onClick={() => onTabChange(tab.id)}
            className={`-mb-px border-b-2 px-1 py-3 text-sm font-medium transition-colors ${
              isActive
                ? 'border-blue-600 text-blue-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}

function QuestionSection({
  question,
  number,
  onTitleChange,
  onDescriptionChange,
  onOptionChange,
  onAddOption,
  onDeleteOption,
}: {
  question: QuestionData
  number: number
  onTitleChange: (questionId: number, value: string) => void
  onDescriptionChange: (questionId: number, value: string) => void
  onOptionChange: (questionId: number, optionId: number, value: string) => void
  onAddOption: (questionId: number) => void
  onDeleteOption: (questionId: number, optionId: number) => void
}) {
  return (
    <section className="space-y-5 rounded-lg border border-slate-200 bg-white p-5">
      <h3 className="text-sm font-semibold text-slate-800">Question {number}</h3>
      <div>
        <label htmlFor={`question-${question.id}-title`} className="mb-2 block text-sm font-medium text-slate-700">
          Question Title
        </label>
        <input
          id={`question-${question.id}-title`}
          type="text"
          value={question.title}
          onChange={(event) => onTitleChange(question.id, event.currentTarget.value)}
          placeholder="Enter a question title"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>
      <div>
        <label htmlFor={`question-${question.id}-description`} className="mb-2 block text-sm font-medium text-slate-700">
          Question Description
        </label>
        <textarea
          id={`question-${question.id}-description`}
          value={question.description}
          onChange={(event) => onDescriptionChange(question.id, event.currentTarget.value)}
          placeholder="Add a description (optional)"
          rows={3}
          className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-slate-700">Options</legend>
        {question.options.map((option, index) => (
          <div key={option.id} className="flex items-end gap-3">
            <div className="min-w-0 flex-1">
              <label htmlFor={`question-${question.id}-option-${option.id}`} className="mb-2 block text-xs font-medium text-slate-500">
                Option {index + 1}
              </label>
              <input
                id={`question-${question.id}-option-${option.id}`}
                type="text"
                value={option.value}
                onChange={(event) => onOptionChange(question.id, option.id, event.currentTarget.value)}
                placeholder={`Enter option ${index + 1}`}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <button
              type="button"
              onClick={() => onDeleteOption(question.id, option.id)}
              disabled={question.options.length <= 2}
              className="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Delete
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onAddOption(question.id)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Add Option
        </button>
      </fieldset>
    </section>
  )
}

function EditorWorkspace({
  activeTab,
  onTabChange,
  questions,
  onPageCountChange,
  onQuestionTitleChange,
  onQuestionDescriptionChange,
  onOptionChange,
  onAddOption,
  onDeleteOption,
}: {
  activeTab: EditorTab
  onTabChange: (tab: EditorTab) => void
  questions: QuestionData[]
  onPageCountChange: (count: number) => void
  onQuestionTitleChange: (questionId: number, value: string) => void
  onQuestionDescriptionChange: (questionId: number, value: string) => void
  onOptionChange: (questionId: number, optionId: number, value: string) => void
  onAddOption: (questionId: number) => void
  onDeleteOption: (questionId: number, optionId: number) => void
}) {
  const isContentTab = activeTab === 'content'
  const pageCount = questions.length

  return (
    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <EditorTabs activeTab={activeTab} onTabChange={onTabChange} />
      <div
        id="editor-panel"
        role="tabpanel"
        aria-labelledby={`${activeTab}-tab`}
        className="py-7"
      >
        {isContentTab ? (
          <div className="space-y-7">
            <section className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Introduction Page</h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Set how many survey pages to include. Each page will contain one question.
                </p>
              </div>
              <div className="max-w-xs">
                <label htmlFor="page-count" className="mb-2 block text-sm font-medium text-slate-700">
                  Number of Survey Pages
                </label>
                <input
                  id="page-count"
                  type="number"
                  min="1"
                  step="1"
                  value={pageCount}
                  onChange={(event) => {
                    const nextCount = event.currentTarget.valueAsNumber
                    if (Number.isInteger(nextCount) && nextCount >= 1) {
                      onPageCountChange(nextCount)
                    }
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </section>
            <div className="space-y-3">
              {questions.map((question, index) => (
                <QuestionSection
                  key={question.id}
                  question={question}
                  number={index + 1}
                  onTitleChange={onQuestionTitleChange}
                  onDescriptionChange={onQuestionDescriptionChange}
                  onOptionChange={onOptionChange}
                  onAddOption={onAddOption}
                  onDeleteOption={onDeleteOption}
                />
              ))}
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Survey styling</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Style controls will be available here.</p>
            <div className="mt-6 min-h-44 rounded-lg border border-dashed border-slate-300 bg-slate-50" />
          </div>
        )}
      </div>
    </section>
  )
}

function MobilePreview() {
  return (
    <aside className="flex min-w-0 flex-col items-center rounded-xl border border-slate-200 bg-white px-5 py-6 shadow-sm">
      <div className="w-full text-left">
        <h2 className="text-sm font-semibold text-slate-900">Mobile preview</h2>
        <p className="mt-1 text-xs text-slate-500">Preview of your survey</p>
      </div>
      <div className="mt-6 flex h-[28rem] w-56 max-w-full flex-col overflow-hidden rounded-[2rem] border-[6px] border-slate-800 bg-white shadow-inner">
        <div className="flex h-7 shrink-0 items-center justify-center bg-slate-800">
          <div className="h-1.5 w-14 rounded-full bg-slate-600" />
        </div>
        <div className="flex flex-1 items-center justify-center bg-slate-50 p-5">
          <p className="text-center text-xs text-slate-400">Survey preview</p>
        </div>
        <div className="flex h-6 shrink-0 items-center justify-center bg-white">
          <div className="h-1 w-16 rounded-full bg-slate-300" />
        </div>
      </div>
    </aside>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState<EditorTab>('content')
  const nextQuestionId = useRef(2)
  const nextOptionId = useRef(3)
  const [questions, setQuestions] = useState<QuestionData[]>([{
    id: 1,
    title: '',
    description: '',
    options: [{ id: 1, value: '' }, { id: 2, value: '' }],
  }])

  function handlePageCountChange(count: number) {
    if (count < questions.length) {
      setQuestions((currentQuestions) => currentQuestions.slice(0, count))
      return
    }

    if (count > questions.length) {
      const newQuestions = Array.from({ length: count - questions.length }, () => ({
        id: nextQuestionId.current++,
        title: '',
        description: '',
        options: [
          { id: nextOptionId.current++, value: '' },
          { id: nextOptionId.current++, value: '' },
        ],
      }))
      setQuestions((currentQuestions) => [...currentQuestions, ...newQuestions])
    }
  }

  function updateQuestion(questionId: number, updates: Partial<Omit<QuestionData, 'id'>>) {
    setQuestions((currentQuestions) => currentQuestions.map((question) =>
      question.id === questionId ? { ...question, ...updates } : question,
    ))
  }

  function handleOptionChange(questionId: number, optionId: number, value: string) {
    setQuestions((currentQuestions) => currentQuestions.map((question) =>
      question.id === questionId
        ? {
            ...question,
            options: question.options.map((option) =>
              option.id === optionId ? { ...option, value } : option,
            ),
          }
        : question,
    ))
  }

  function handleAddOption(questionId: number) {
    const newOption = { id: nextOptionId.current++, value: '' }
    setQuestions((currentQuestions) => currentQuestions.map((question) =>
      question.id === questionId
        ? { ...question, options: [...question.options, newOption] }
        : question,
    ))
  }

  function handleDeleteOption(questionId: number, optionId: number) {
    setQuestions((currentQuestions) => currentQuestions.map((question) =>
      question.id === questionId && question.options.length > 2
        ? { ...question, options: question.options.filter((option) => option.id !== optionId) }
        : question,
    ))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-5 sm:px-8">
          <h1 className="text-lg font-semibold tracking-tight">
            Survey Campaign Builder
          </h1>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 px-4 py-6 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
        <EditorWorkspace
          activeTab={activeTab}
          onTabChange={setActiveTab}
          questions={questions}
          onPageCountChange={handlePageCountChange}
          onQuestionTitleChange={(questionId, value) => updateQuestion(questionId, { title: value })}
          onQuestionDescriptionChange={(questionId, value) => updateQuestion(questionId, { description: value })}
          onOptionChange={handleOptionChange}
          onAddOption={handleAddOption}
          onDeleteOption={handleDeleteOption}
        />
        <MobilePreview />
      </main>
    </div>
  )
}

export default App
