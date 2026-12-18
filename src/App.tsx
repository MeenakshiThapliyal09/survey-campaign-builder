import { useState } from 'react'

type EditorTab = 'content' | 'styling'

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

function EditorWorkspace({ activeTab, onTabChange }: {
  activeTab: EditorTab
  onTabChange: (tab: EditorTab) => void
}) {
  const isContentTab = activeTab === 'content'

  return (
    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <EditorTabs activeTab={activeTab} onTabChange={onTabChange} />
      <div
        id="editor-panel"
        role="tabpanel"
        aria-labelledby={`${activeTab}-tab`}
        className="py-7"
      >
        <h2 className="text-lg font-semibold text-slate-900">
          {isContentTab ? 'Survey content' : 'Survey styling'}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          {isContentTab
            ? 'Content editing will be available here.'
            : 'Style controls will be available here.'}
        </p>
        <div className="mt-6 min-h-44 rounded-lg border border-dashed border-slate-300 bg-slate-50" />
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
        <EditorWorkspace activeTab={activeTab} onTabChange={setActiveTab} />
        <MobilePreview />
      </main>
    </div>
  )
}

export default App
