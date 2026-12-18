import { useRef, useState } from 'react'

type EditorTab = 'content' | 'styling'
type QuestionOption = { id: number; value: string }
type QuestionCondition = {
  selectedOptionId: number | null
  redirectQuestionId: number | null
}
type ThankYouPageSettings = {
  enabled: boolean
  mediaFile: File | null
  title: string
  description: string
  buttonText: string
  redirectType: 'none' | 'url'
  redirectUrl: string
}
type QuestionData = {
  id: number
  title: string
  description: string
  options: QuestionOption[]
  additionalComments: boolean
  condition: QuestionCondition | null
  submitButtonText: string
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

function ThankYouPageSection({
  settings,
  mediaError,
  onChange,
  onMediaFileChange,
  onMediaError,
}: {
  settings: ThankYouPageSettings
  mediaError: string | null
  onChange: (updates: Partial<ThankYouPageSettings>) => void
  onMediaFileChange: (file: File) => boolean
  onMediaError: (error: string | null) => void
}) {
  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Thank You Page</h2>
          <p className="mt-1 text-sm text-slate-500">Configure an optional page shown after the survey.</p>
        </div>
        <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={settings.enabled}
            onChange={(event) => onChange({ enabled: event.currentTarget.checked })}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>{settings.enabled ? 'Enabled' : 'Disabled'}</span>
        </label>
      </div>
      {settings.enabled && (
        <div className="space-y-5 border-t border-slate-200 pt-5">
          <div>
            <label htmlFor="thank-you-media" className="mb-2 block text-sm font-medium text-slate-700">
              Upload Media
            </label>
            <input
              id="thank-you-media"
              type="file"
              accept="image/png,image/jpeg,image/gif,.png,.jpg,.jpeg,.gif,.json,.lottie"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0]
                if (file && !onMediaFileChange(file)) {
                  event.currentTarget.value = ''
                }
              }}
              onClick={() => onMediaError(null)}
              className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-slate-700 hover:file:bg-slate-200"
            />
            <p className="mt-1 text-xs text-slate-500">Supported formats: PNG, JPG, JPEG, GIF and Lottie (.json, .lottie).</p>
            {settings.mediaFile && (
              <p className="mt-2 text-sm text-slate-700">Selected file: {settings.mediaFile.name}</p>
            )}
            {mediaError && <p className="mt-2 text-sm text-red-600" role="alert">{mediaError}</p>}
          </div>
          <div>
            <label htmlFor="thank-you-title" className="mb-2 block text-sm font-medium text-slate-700">
              Thank You Title
            </label>
            <input
              id="thank-you-title"
              type="text"
              value={settings.title}
              onChange={(event) => onChange({ title: event.currentTarget.value })}
              placeholder="Enter a title"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="thank-you-description" className="mb-2 block text-sm font-medium text-slate-700">
              Thank You Description
            </label>
            <textarea
              id="thank-you-description"
              value={settings.description}
              onChange={(event) => onChange({ description: event.currentTarget.value })}
              placeholder="Enter a description"
              rows={3}
              className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label htmlFor="thank-you-button-text" className="mb-2 block text-sm font-medium text-slate-700">
              Button Text
            </label>
            <input
              id="thank-you-button-text"
              type="text"
              value={settings.buttonText}
              onChange={(event) => onChange({ buttonText: event.currentTarget.value })}
              placeholder="Continue"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="thank-you-redirect-type" className="mb-2 block text-sm font-medium text-slate-700">
                Redirect
              </label>
              <select
                id="thank-you-redirect-type"
                value={settings.redirectType}
                onChange={(event) => onChange({ redirectType: event.currentTarget.value as 'none' | 'url' })}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="none">None</option>
                <option value="url">URL</option>
              </select>
            </div>
            {settings.redirectType === 'url' && (
              <div>
                <label htmlFor="thank-you-redirect-url" className="mb-2 block text-sm font-medium text-slate-700">
                  Redirect URL
                </label>
                <input
                  id="thank-you-redirect-url"
                  type="url"
                  value={settings.redirectUrl}
                  onChange={(event) => onChange({ redirectUrl: event.currentTarget.value })}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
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
  allQuestions,
  onAdditionalCommentsChange,
  onAddCondition,
  onRemoveCondition,
  onConditionOptionChange,
  onConditionRedirectChange,
  onSubmitButtonTextChange,
}: {
  question: QuestionData
  number: number
  onTitleChange: (questionId: number, value: string) => void
  onDescriptionChange: (questionId: number, value: string) => void
  onOptionChange: (questionId: number, optionId: number, value: string) => void
  onAddOption: (questionId: number) => void
  onDeleteOption: (questionId: number, optionId: number) => void
  allQuestions: QuestionData[]
  onAdditionalCommentsChange: (questionId: number, enabled: boolean) => void
  onAddCondition: (questionId: number) => void
  onRemoveCondition: (questionId: number) => void
  onConditionOptionChange: (questionId: number, optionId: number | null) => void
  onConditionRedirectChange: (questionId: number, targetId: number | null) => void
  onSubmitButtonTextChange: (questionId: number, text: string) => void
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
      <section className="space-y-3 border-t border-slate-200 pt-5">
        <h4 className="text-sm font-semibold text-slate-800">Submit Button</h4>
        <div>
          <label htmlFor={`question-${question.id}-submit-text`} className="mb-2 block text-sm font-medium text-slate-700">
            Button Text
          </label>
          <input
            id={`question-${question.id}-submit-text`}
            type="text"
            value={question.submitButtonText}
            onChange={(event) => onSubmitButtonTextChange(question.id, event.currentTarget.value)}
            placeholder="Submit"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </section>
      <section className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 px-4 py-3">
        <div>
          <h4 className="text-sm font-medium text-slate-800">Additional Comments</h4>
          <p className="mt-0.5 text-xs text-slate-500">Allow respondents to leave a comment.</p>
        </div>
        <label className="inline-flex shrink-0 items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={question.additionalComments}
            onChange={(event) => onAdditionalCommentsChange(question.id, event.currentTarget.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>{question.additionalComments ? 'Enabled' : 'Disabled'}</span>
        </label>
      </section>
      <section className="space-y-4 border-t border-slate-200 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-semibold text-slate-800">Logic</h4>
            <p className="mt-0.5 text-xs text-slate-500">Configure a mock redirect condition for this question.</p>
          </div>
          {question.condition ? (
            <button
              type="button"
              onClick={() => onRemoveCondition(question.id)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white"
            >
              Remove Condition
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onAddCondition(question.id)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white"
            >
              Add Condition
            </button>
          )}
        </div>
        {question.condition && (
          <div className="grid gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`question-${question.id}-condition-option`} className="mb-2 block text-xs font-medium text-slate-600">
                Selected Option
              </label>
              <select
                id={`question-${question.id}-condition-option`}
                value={question.condition.selectedOptionId ?? ''}
                onChange={(event) => onConditionOptionChange(
                  question.id,
                  event.currentTarget.value ? Number(event.currentTarget.value) : null,
                )}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {question.options.map((option, index) => (
                  <option key={option.id} value={option.id}>
                    {option.value.trim() || `Option ${index + 1}`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`question-${question.id}-condition-redirect`} className="mb-2 block text-xs font-medium text-slate-600">
                Redirect To
              </label>
              <select
                id={`question-${question.id}-condition-redirect`}
                value={question.condition.redirectQuestionId ?? ''}
                onChange={(event) => onConditionRedirectChange(
                  question.id,
                  event.currentTarget.value ? Number(event.currentTarget.value) : null,
                )}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                {allQuestions.map((targetQuestion, index) => (
                  <option key={targetQuestion.id} value={targetQuestion.id}>
                    {targetQuestion.title.trim() || `Question ${index + 1}`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </section>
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
  onAdditionalCommentsChange,
  onAddCondition,
  onRemoveCondition,
  onConditionOptionChange,
  onConditionRedirectChange,
  onSubmitButtonTextChange,
  thankYouSettings,
  thankYouMediaError,
  onThankYouSettingsChange,
  onThankYouMediaFileChange,
  onThankYouMediaError,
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
  onAdditionalCommentsChange: (questionId: number, enabled: boolean) => void
  onAddCondition: (questionId: number) => void
  onRemoveCondition: (questionId: number) => void
  onConditionOptionChange: (questionId: number, optionId: number | null) => void
  onConditionRedirectChange: (questionId: number, targetId: number | null) => void
  onSubmitButtonTextChange: (questionId: number, text: string) => void
  thankYouSettings: ThankYouPageSettings
  thankYouMediaError: string | null
  onThankYouSettingsChange: (updates: Partial<ThankYouPageSettings>) => void
  onThankYouMediaFileChange: (file: File) => boolean
  onThankYouMediaError: (error: string | null) => void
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
                  allQuestions={questions}
                  onAdditionalCommentsChange={onAdditionalCommentsChange}
                  onAddCondition={onAddCondition}
                  onRemoveCondition={onRemoveCondition}
                  onConditionOptionChange={onConditionOptionChange}
                  onConditionRedirectChange={onConditionRedirectChange}
                  onSubmitButtonTextChange={onSubmitButtonTextChange}
                />
              ))}
            </div>
            <ThankYouPageSection
              settings={thankYouSettings}
              mediaError={thankYouMediaError}
              onChange={onThankYouSettingsChange}
              onMediaFileChange={onThankYouMediaFileChange}
              onMediaError={onThankYouMediaError}
            />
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
    additionalComments: false,
    condition: null,
    submitButtonText: 'Submit',
  }])
  const [thankYouSettings, setThankYouSettings] = useState<ThankYouPageSettings>({
    enabled: false,
    mediaFile: null,
    title: '',
    description: '',
    buttonText: 'Continue',
    redirectType: 'none',
    redirectUrl: '',
  })
  const [thankYouMediaError, setThankYouMediaError] = useState<string | null>(null)

  function handlePageCountChange(count: number) {
    if (count < questions.length) {
      setQuestions((currentQuestions) => {
        const retainedQuestions = currentQuestions.slice(0, count)
        const retainedIds = new Set(retainedQuestions.map((question) => question.id))
        const fallbackTargetId = retainedQuestions[0]?.id ?? null

        return retainedQuestions.map((question) => {
          const condition = question.condition
          if (condition?.redirectQuestionId && !retainedIds.has(condition.redirectQuestionId)) {
            return {
              ...question,
              condition: { ...condition, redirectQuestionId: fallbackTargetId },
            }
          }
          return question
        })
      })
      return
    }

    if (count > questions.length) {
      const newQuestions = Array.from({ length: count - questions.length }, () => ({
        id: nextQuestionId.current++,
        title: '',
        description: '',
        additionalComments: false,
        condition: null,
        submitButtonText: 'Submit',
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
    setQuestions((currentQuestions) => currentQuestions.map((question) => {
      if (question.id !== questionId || question.options.length <= 2) {
        return question
      }

      const options = question.options.filter((option) => option.id !== optionId)
      const condition = question.condition?.selectedOptionId === optionId
        ? { ...question.condition, selectedOptionId: options[0].id }
        : question.condition

      return { ...question, options, condition }
    }))
  }

  function handleAddCondition(questionId: number) {
    const question = questions.find((item) => item.id === questionId)
    if (!question) return

    const firstTarget = questions.find((item) => item.id !== questionId) ?? question
    updateQuestion(questionId, {
      condition: {
        selectedOptionId: question.options[0]?.id ?? null,
        redirectQuestionId: firstTarget.id,
      },
    })
  }

  function handleConditionOptionChange(questionId: number, optionId: number | null) {
    const question = questions.find((item) => item.id === questionId)
    if (question?.condition) {
      updateQuestion(questionId, {
        condition: { ...question.condition, selectedOptionId: optionId },
      })
    }
  }

  function handleConditionRedirectChange(questionId: number, targetId: number | null) {
    const question = questions.find((item) => item.id === questionId)
    if (question?.condition) {
      updateQuestion(questionId, {
        condition: { ...question.condition, redirectQuestionId: targetId },
      })
    }
  }

  function handleThankYouMediaFileChange(file: File) {
    const extension = file.name.split('.').pop()?.toLowerCase()
    const supportedExtensions = ['png', 'jpg', 'jpeg', 'gif', 'json', 'lottie']

    if (extension && supportedExtensions.includes(extension)) {
      setThankYouSettings((current) => ({ ...current, mediaFile: file }))
      setThankYouMediaError(null)
      return true
    }

    setThankYouMediaError('Unsupported file type. Choose a PNG, JPG, JPEG, GIF, or Lottie file.')
    return false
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
          onAdditionalCommentsChange={(questionId, enabled) => updateQuestion(questionId, { additionalComments: enabled })}
          onAddCondition={handleAddCondition}
          onRemoveCondition={(questionId) => updateQuestion(questionId, { condition: null })}
          onConditionOptionChange={handleConditionOptionChange}
          onConditionRedirectChange={handleConditionRedirectChange}
          onSubmitButtonTextChange={(questionId, text) => updateQuestion(questionId, { submitButtonText: text })}
          thankYouSettings={thankYouSettings}
          thankYouMediaError={thankYouMediaError}
          onThankYouSettingsChange={(updates) => setThankYouSettings((current) => ({ ...current, ...updates }))}
          onThankYouMediaFileChange={handleThankYouMediaFileChange}
          onThankYouMediaError={setThankYouMediaError}
        />
        <MobilePreview />
      </main>
    </div>
  )
}

export default App
