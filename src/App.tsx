import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Lottie } from 'lottie-react'

type EditorTab = 'content' | 'styling'
type CornerRadius = { topLeft: number; topRight: number; bottomLeft: number; bottomRight: number }
type Margins = { top: number; bottom: number; left: number; right: number }
type TypographySettings = {
  color: string
  fontFamily: string
  fontSize: number
  fontWeight: string
  alignment: 'Left' | 'Center' | 'Right'
  margins: Margins
}
type OptionStyleSettings = {
  borderColor: string
  textColor: string
  backgroundColor: string
  borderWidth: number
  fontSize: number
  fontWeight: string
  fontStyle: 'Normal' | 'Italic'
  alignment: 'Left' | 'Center' | 'Right'
}
type PageTextStyling = {
  color: string
  fontFamily: string
  fontSize: number
  fontStyle: 'Normal' | 'Italic'
  alignment: 'Left' | 'Center' | 'Right'
  margins: Margins
}
type ButtonStyling = {
  fullWidth: boolean
  borderColor: string
  textColor: string
  backgroundColor: string
  fontFamily: string
  fontSize: number
  fontStyle: 'Normal' | 'Italic'
  height: number
  width: number
  borderWidth: number
  cornerRadius: CornerRadius
  alignment: 'Left' | 'Center' | 'Right'
  margins: Margins
}
type StylingSettings = {
  appearance: {
    backgroundColor: string
    cornerRadius: CornerRadius
    displayDelay: number
    backdropColor: string
    backdropOpacity: number
  }
  questionTitle: TypographySettings & { bold: boolean; italic: boolean; underline: boolean }
  subtitle: TypographySettings & { fontStyle: 'Normal' | 'Italic' }
  optionList: {
    layout: string
    optionHeight: number
    bulletSpacing: number
    optionSpacing: number
    cornerRadius: CornerRadius
  }
  selectedOption: OptionStyleSettings
  unselectedOption: OptionStyleSettings
  additionalComments: OptionStyleSettings
  ctaButton: ButtonStyling
  crossButton: {
    enabled: boolean
    style: string
    customIcon: File | null
    crossColor: string
    fillColor: string
    strokeColor: string
    size: number
    margins: Margins
  }
  thankYouTitle: PageTextStyling
  thankYouSubtitle: PageTextStyling
  image: { width: number; height: number; margins: Margins }
  thankYouButton: ButtonStyling
}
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

const fontWeights = ['300', '400', '500', '600', '700', '800']
const textStyles: StylingSettings['selectedOption']['fontStyle'][] = ['Normal', 'Italic']
const alignments: StylingSettings['selectedOption']['alignment'][] = ['Left', 'Center', 'Right']
const crossButtonStyles = ['Simple X', 'Rounded X', 'Circle X']

const initialStylingSettings: StylingSettings = {
  appearance: {
    backgroundColor: '#ffffff',
    cornerRadius: { topLeft: 8, topRight: 8, bottomLeft: 8, bottomRight: 8 },
    displayDelay: 0,
    backdropColor: '#f1ebdd',
    backdropOpacity: 50,
  },
  questionTitle: {
    color: '#29332d', fontFamily: 'Arial', fontSize: 20, fontWeight: '600',
    bold: false, italic: false, underline: false, alignment: 'Left',
    margins: { top: 0, bottom: 8, left: 0, right: 0 },
  },
  subtitle: {
    color: '#536257', fontFamily: 'Arial', fontSize: 15, fontWeight: '400',
    fontStyle: 'Normal', alignment: 'Left',
    margins: { top: 0, bottom: 12, left: 0, right: 0 },
  },
  optionList: {
    layout: 'Radio Style', optionHeight: 40, bulletSpacing: 8, optionSpacing: 8,
    cornerRadius: { topLeft: 8, topRight: 8, bottomLeft: 8, bottomRight: 8 },
  },
  selectedOption: {
    borderColor: '#315c45', textColor: '#29332d', backgroundColor: '#e4ede4',
    borderWidth: 1, fontSize: 15, fontWeight: '500', fontStyle: 'Normal', alignment: 'Left',
  },
  unselectedOption: {
    borderColor: '#dce4da', textColor: '#29332d', backgroundColor: '#ffffff',
    borderWidth: 1, fontSize: 15, fontWeight: '400', fontStyle: 'Normal', alignment: 'Left',
  },
  additionalComments: {
    borderColor: '#dce4da', textColor: '#29332d', backgroundColor: '#ffffff',
    borderWidth: 1, fontSize: 15, fontWeight: '400', fontStyle: 'Normal', alignment: 'Left',
  },
  ctaButton: {
    fullWidth: false, borderColor: '#315c45', textColor: '#ffffff', backgroundColor: '#315c45',
    fontFamily: 'Arial', fontSize: 15, fontStyle: 'Normal', height: 46, width: 180,
    borderWidth: 1, cornerRadius: { topLeft: 8, topRight: 8, bottomLeft: 8, bottomRight: 8 },
    alignment: 'Center', margins: { top: 8, bottom: 0, left: 0, right: 0 },
  },
  crossButton: {
    enabled: true, style: crossButtonStyles[0], customIcon: null,
    crossColor: '#29332d', fillColor: '#ffffff', strokeColor: '#dce4da', size: 24,
    margins: { top: 0, bottom: 0, left: 0, right: 0 },
  },
  thankYouTitle: {
    color: '#29332d', fontFamily: 'Arial', fontSize: 24, fontStyle: 'Normal',
    alignment: 'Center', margins: { top: 0, bottom: 8, left: 0, right: 0 },
  },
  thankYouSubtitle: {
    color: '#536257', fontFamily: 'Arial', fontSize: 14, fontStyle: 'Normal',
    alignment: 'Center', margins: { top: 0, bottom: 16, left: 0, right: 0 },
  },
  image: { width: 240, height: 160, margins: { top: 0, bottom: 16, left: 0, right: 0 } },
  thankYouButton: {
    fullWidth: false, borderColor: '#315c45', textColor: '#ffffff', backgroundColor: '#315c45',
    fontFamily: 'Arial', fontSize: 15, fontStyle: 'Normal', height: 46, width: 180,
    borderWidth: 1, cornerRadius: { topLeft: 8, topRight: 8, bottomLeft: 8, bottomRight: 8 },
    alignment: 'Center', margins: { top: 8, bottom: 0, left: 0, right: 0 },
  },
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

function SettingField({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-slate-600">{label}</label>
      {children}
    </div>
  )
}

function ColorSetting({ id, label, value, onChange }: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <SettingField id={id} label={label}>
      <input
        id={id}
        type="color"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="h-9 w-full cursor-pointer rounded-md border border-slate-300 bg-white p-1"
      />
    </SettingField>
  )
}

function NumberSetting({ id, label, value, onChange, min, max, step = 1 }: {
  id: string
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
}) {
  return (
    <SettingField id={id} label={label}>
      <input
        id={id}
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => {
          const nextValue = event.currentTarget.valueAsNumber
          onChange(Number.isFinite(nextValue) ? nextValue : 0)
        }}
        className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </SettingField>
  )
}

function TextSetting({ id, label, value, onChange }: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <SettingField id={id} label={label}>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </SettingField>
  )
}

function SelectSetting({ id, label, value, options, onChange }: {
  id: string
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <SettingField id={id} label={label}>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </SettingField>
  )
}

function ToggleSetting({ id, label, checked, onChange }: {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label htmlFor={id} className="flex h-full min-h-14 cursor-pointer items-center justify-between gap-3 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
      <span>{label}</span>
      <span className="relative inline-flex shrink-0 items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.currentTarget.checked)}
          className="peer sr-only"
        />
        <span aria-hidden="true" className="h-6 w-11 rounded-full bg-slate-300 transition-colors peer-checked:bg-[#315c45] peer-focus-visible:ring-2 peer-focus-visible:ring-[#315c45] peer-focus-visible:ring-offset-2" />
        <span aria-hidden="true" className="pointer-events-none absolute left-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  )
}

function StylingCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="mb-4 border-b border-slate-100 pb-3 text-sm font-semibold tracking-wide text-slate-800">{title}</h3>
      {children}
    </section>
  )
}

function CornerRadiusSettings({ idPrefix, value, onChange }: {
  idPrefix: string
  value: CornerRadius
  onChange: (updates: Partial<CornerRadius>) => void
}) {
  const corners: { key: keyof CornerRadius; label: string }[] = [
    { key: 'topLeft', label: 'Top Left' },
    { key: 'topRight', label: 'Top Right' },
    { key: 'bottomLeft', label: 'Bottom Left' },
    { key: 'bottomRight', label: 'Bottom Right' },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {corners.map((corner) => (
        <NumberSetting
          key={corner.key}
          id={`${idPrefix}-${corner.key}`}
          label={`${corner.label} (px)`}
          value={value[corner.key]}
          min={0}
          onChange={(nextValue) => onChange({ [corner.key]: nextValue })}
        />
      ))}
    </div>
  )
}

function MarginSettings({ idPrefix, value, onChange }: {
  idPrefix: string
  value: Margins
  onChange: (updates: Partial<Margins>) => void
}) {
  const sides: { key: keyof Margins; label: string }[] = [
    { key: 'top', label: 'Top' },
    { key: 'bottom', label: 'Bottom' },
    { key: 'left', label: 'Left' },
    { key: 'right', label: 'Right' },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {sides.map((side) => (
        <NumberSetting
          key={side.key}
          id={`${idPrefix}-${side.key}`}
          label={`${side.label} Margin (px)`}
          value={value[side.key]}
          onChange={(nextValue) => onChange({ [side.key]: nextValue })}
        />
      ))}
    </div>
  )
}

function StylingWorkspace({
  settings,
  onUpdate,
  onAppearanceRadiusChange,
  onTitleMarginsChange,
  onSubtitleMarginsChange,
  onOptionRadiusChange,
}: {
  settings: StylingSettings
  onUpdate: <K extends keyof StylingSettings>(section: K, updates: Partial<StylingSettings[K]>) => void
  onAppearanceRadiusChange: (updates: Partial<CornerRadius>) => void
  onTitleMarginsChange: (updates: Partial<Margins>) => void
  onSubtitleMarginsChange: (updates: Partial<Margins>) => void
  onOptionRadiusChange: (updates: Partial<CornerRadius>) => void
}) {
  const appearance = settings.appearance
  const title = settings.questionTitle
  const subtitle = settings.subtitle
  const optionList = settings.optionList

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Styling</h2>
        <p className="mt-1 text-sm text-slate-500">Configure the appearance of your survey.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <StylingCard title="Appearance">
          <div className="grid grid-cols-2 gap-3">
            <ColorSetting id="appearance-background-color" label="Background Color" value={appearance.backgroundColor} onChange={(backgroundColor) => onUpdate('appearance', { backgroundColor })} />
            <NumberSetting id="appearance-display-delay" label="Display Delay (seconds)" value={appearance.displayDelay} min={0} step={0.1} onChange={(displayDelay) => onUpdate('appearance', { displayDelay })} />
            <ColorSetting id="appearance-backdrop-color" label="Backdrop Color" value={appearance.backdropColor} onChange={(backdropColor) => onUpdate('appearance', { backdropColor })} />
            <NumberSetting id="appearance-backdrop-opacity" label="Backdrop Opacity (%)" value={appearance.backdropOpacity} min={0} max={100} onChange={(backdropOpacity) => onUpdate('appearance', { backdropOpacity })} />
          </div>
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium text-slate-600">Corner Radius (px)</p>
            <CornerRadiusSettings idPrefix="appearance-radius" value={appearance.cornerRadius} onChange={onAppearanceRadiusChange} />
          </div>
        </StylingCard>

        <StylingCard title="Question Title Styling">
          <div className="grid grid-cols-2 gap-3">
            <ColorSetting id="question-title-color" label="Color" value={title.color} onChange={(color) => onUpdate('questionTitle', { color })} />
            <TextSetting id="question-title-font-family" label="Font Family" value={title.fontFamily} onChange={(fontFamily) => onUpdate('questionTitle', { fontFamily })} />
            <NumberSetting id="question-title-font-size" label="Font Size (px)" value={title.fontSize} min={1} onChange={(fontSize) => onUpdate('questionTitle', { fontSize })} />
            <SelectSetting id="question-title-font-weight" label="Font Weight" value={title.fontWeight} options={fontWeights} onChange={(fontWeight) => onUpdate('questionTitle', { fontWeight })} />
            <SelectSetting id="question-title-alignment" label="Alignment" value={title.alignment} options={alignments} onChange={(value) => onUpdate('questionTitle', { alignment: value as TypographySettings['alignment'] })} />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <ToggleSetting id="question-title-bold" label="Bold" checked={title.bold} onChange={(bold) => onUpdate('questionTitle', { bold })} />
            <ToggleSetting id="question-title-italic" label="Italic" checked={title.italic} onChange={(italic) => onUpdate('questionTitle', { italic })} />
            <ToggleSetting id="question-title-underline" label="Underline" checked={title.underline} onChange={(underline) => onUpdate('questionTitle', { underline })} />
          </div>
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium text-slate-600">Margins (px)</p>
            <MarginSettings idPrefix="question-title-margin" value={title.margins} onChange={onTitleMarginsChange} />
          </div>
        </StylingCard>

        <StylingCard title="Subtitle Styling">
          <div className="grid grid-cols-2 gap-3">
            <ColorSetting id="subtitle-color" label="Color" value={subtitle.color} onChange={(color) => onUpdate('subtitle', { color })} />
            <TextSetting id="subtitle-font-family" label="Font Family" value={subtitle.fontFamily} onChange={(fontFamily) => onUpdate('subtitle', { fontFamily })} />
            <NumberSetting id="subtitle-font-size" label="Font Size (px)" value={subtitle.fontSize} min={1} onChange={(fontSize) => onUpdate('subtitle', { fontSize })} />
            <SelectSetting id="subtitle-font-weight" label="Font Weight" value={subtitle.fontWeight} options={fontWeights} onChange={(fontWeight) => onUpdate('subtitle', { fontWeight })} />
            <SelectSetting id="subtitle-font-style" label="Font Style" value={subtitle.fontStyle} options={textStyles} onChange={(value) => onUpdate('subtitle', { fontStyle: value as StylingSettings['subtitle']['fontStyle'] })} />
            <SelectSetting id="subtitle-alignment" label="Alignment" value={subtitle.alignment} options={alignments} onChange={(value) => onUpdate('subtitle', { alignment: value as TypographySettings['alignment'] })} />
          </div>
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium text-slate-600">Margins (px)</p>
            <MarginSettings idPrefix="subtitle-margin" value={subtitle.margins} onChange={onSubtitleMarginsChange} />
          </div>
        </StylingCard>

        <StylingCard title="Option List Style">
          <div className="grid grid-cols-2 gap-3">
            <SelectSetting id="option-list-layout" label="Option Layout" value={optionList.layout} options={['Radio Style', 'Checkbox Style', 'Filled Option', 'Alternative Layout']} onChange={(layout) => onUpdate('optionList', { layout })} />
            <NumberSetting id="option-list-height" label="Option Height (px)" value={optionList.optionHeight} min={0} onChange={(optionHeight) => onUpdate('optionList', { optionHeight })} />
            <NumberSetting id="option-list-bullet-spacing" label="Bullet Spacing (px)" value={optionList.bulletSpacing} min={0} onChange={(bulletSpacing) => onUpdate('optionList', { bulletSpacing })} />
            <NumberSetting id="option-list-option-spacing" label="Option Spacing (px)" value={optionList.optionSpacing} min={0} onChange={(optionSpacing) => onUpdate('optionList', { optionSpacing })} />
          </div>
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium text-slate-600">Corner Radius (px)</p>
            <CornerRadiusSettings idPrefix="option-list-radius" value={optionList.cornerRadius} onChange={onOptionRadiusChange} />
          </div>
        </StylingCard>

        <OptionStyleCard title="Selected Option Styling" section="selectedOption" settings={settings.selectedOption} onUpdate={onUpdate} />
        <OptionStyleCard title="Unselected Option Styling" section="unselectedOption" settings={settings.unselectedOption} onUpdate={onUpdate} />
        <OptionStyleCard title="Additional Comments Styling" section="additionalComments" settings={settings.additionalComments} onUpdate={onUpdate} />
        <ButtonStyleCard title="CTA Button Styling" section="ctaButton" settings={settings.ctaButton} onUpdate={onUpdate} />
        <CrossButtonStyleCard settings={settings.crossButton} onUpdate={onUpdate} />
        <PageTextStyleCard title="Thank You Page Title Styling" section="thankYouTitle" settings={settings.thankYouTitle} onUpdate={onUpdate} />
        <PageTextStyleCard title="Thank You Page Subtitle Styling" section="thankYouSubtitle" settings={settings.thankYouSubtitle} onUpdate={onUpdate} />
        <ImageStyleCard settings={settings.image} onUpdate={onUpdate} />
        <ButtonStyleCard title="Thank You Button Styling" section="thankYouButton" settings={settings.thankYouButton} onUpdate={onUpdate} />
      </div>
    </div>
  )
}

function OptionStyleCard({
  title,
  section,
  settings,
  onUpdate,
}: {
  title: string
  section: 'selectedOption' | 'unselectedOption' | 'additionalComments'
  settings: OptionStyleSettings
  onUpdate: <K extends keyof StylingSettings>(section: K, updates: Partial<StylingSettings[K]>) => void
}) {
  const prefix = section === 'selectedOption'
    ? 'selected-option'
    : section === 'unselectedOption' ? 'unselected-option' : 'additional-comment'

  return (
    <StylingCard title={title}>
      <div className="grid grid-cols-2 gap-3">
        <ColorSetting id={`${prefix}-border-color`} label="Border Color" value={settings.borderColor} onChange={(borderColor) => onUpdate(section, { borderColor })} />
        <ColorSetting id={`${prefix}-text-color`} label="Text Color" value={settings.textColor} onChange={(textColor) => onUpdate(section, { textColor })} />
        <ColorSetting id={`${prefix}-background-color`} label="Background Color" value={settings.backgroundColor} onChange={(backgroundColor) => onUpdate(section, { backgroundColor })} />
        <NumberSetting id={`${prefix}-border-width`} label="Border Width (px)" value={settings.borderWidth} min={0} onChange={(borderWidth) => onUpdate(section, { borderWidth })} />
        <NumberSetting id={`${prefix}-font-size`} label="Font Size (px)" value={settings.fontSize} min={1} onChange={(fontSize) => onUpdate(section, { fontSize })} />
        <SelectSetting id={`${prefix}-font-weight`} label="Font Weight" value={settings.fontWeight} options={fontWeights} onChange={(fontWeight) => onUpdate(section, { fontWeight })} />
        <SelectSetting id={`${prefix}-font-style`} label="Font Style" value={settings.fontStyle} options={textStyles} onChange={(value) => onUpdate(section, { fontStyle: value as OptionStyleSettings['fontStyle'] })} />
        <SelectSetting id={`${prefix}-alignment`} label="Alignment" value={settings.alignment} options={alignments} onChange={(value) => onUpdate(section, { alignment: value as OptionStyleSettings['alignment'] })} />
      </div>
    </StylingCard>
  )
}

function PageTextStyleCard({ title, section, settings, onUpdate }: {
  title: string
  section: 'thankYouTitle' | 'thankYouSubtitle'
  settings: PageTextStyling
  onUpdate: <K extends keyof StylingSettings>(section: K, updates: Partial<StylingSettings[K]>) => void
}) {
  const prefix = section === 'thankYouTitle' ? 'thank-you-title' : 'thank-you-subtitle'

  return (
    <StylingCard title={title}>
      <div className="grid grid-cols-2 gap-3">
        <ColorSetting id={`${prefix}-color`} label="Color" value={settings.color} onChange={(color) => onUpdate(section, { color })} />
        <TextSetting id={`${prefix}-font-family`} label="Font Family" value={settings.fontFamily} onChange={(fontFamily) => onUpdate(section, { fontFamily })} />
        <NumberSetting id={`${prefix}-font-size`} label="Font Size (px)" value={settings.fontSize} min={1} onChange={(fontSize) => onUpdate(section, { fontSize })} />
        <SelectSetting id={`${prefix}-font-style`} label="Font Style" value={settings.fontStyle} options={textStyles} onChange={(fontStyle) => onUpdate(section, { fontStyle: fontStyle as PageTextStyling['fontStyle'] })} />
        <SelectSetting id={`${prefix}-alignment`} label="Alignment" value={settings.alignment} options={alignments} onChange={(alignment) => onUpdate(section, { alignment: alignment as PageTextStyling['alignment'] })} />
      </div>
      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-slate-600">Margins (px)</p>
        <MarginSettings
          idPrefix={`${prefix}-margin`}
          value={settings.margins}
          onChange={(updates) => onUpdate(section, { margins: { ...settings.margins, ...updates } })}
        />
      </div>
    </StylingCard>
  )
}

function ButtonStyleCard({ title, section, settings, onUpdate }: {
  title: string
  section: 'ctaButton' | 'thankYouButton'
  settings: ButtonStyling
  onUpdate: <K extends keyof StylingSettings>(section: K, updates: Partial<StylingSettings[K]>) => void
}) {
  const prefix = section === 'ctaButton' ? 'cta-button' : 'thank-you-button'

  return (
    <StylingCard title={title}>
      <div className="mb-3">
        <ToggleSetting
          id={`${prefix}-full-width`}
          label={section === 'ctaButton' ? 'Occupy Full Width' : 'Full Width'}
          checked={settings.fullWidth}
          onChange={(fullWidth) => onUpdate(section, { fullWidth })}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <ColorSetting id={`${prefix}-border-color`} label="Border Color" value={settings.borderColor} onChange={(borderColor) => onUpdate(section, { borderColor })} />
        <ColorSetting id={`${prefix}-text-color`} label="Text Color" value={settings.textColor} onChange={(textColor) => onUpdate(section, { textColor })} />
        <ColorSetting id={`${prefix}-background-color`} label="Background Color" value={settings.backgroundColor} onChange={(backgroundColor) => onUpdate(section, { backgroundColor })} />
        <TextSetting id={`${prefix}-font-family`} label="Font Family" value={settings.fontFamily} onChange={(fontFamily) => onUpdate(section, { fontFamily })} />
        <NumberSetting id={`${prefix}-font-size`} label="Font Size (px)" value={settings.fontSize} min={1} onChange={(fontSize) => onUpdate(section, { fontSize })} />
        <SelectSetting id={`${prefix}-font-style`} label="Font Style" value={settings.fontStyle} options={textStyles} onChange={(fontStyle) => onUpdate(section, { fontStyle: fontStyle as ButtonStyling['fontStyle'] })} />
        <NumberSetting id={`${prefix}-height`} label="Height (px)" value={settings.height} min={0} onChange={(height) => onUpdate(section, { height })} />
        <NumberSetting id={`${prefix}-width`} label="Width (px)" value={settings.width} min={0} onChange={(width) => onUpdate(section, { width })} />
        <NumberSetting id={`${prefix}-border-width`} label="Border Width (px)" value={settings.borderWidth} min={0} onChange={(borderWidth) => onUpdate(section, { borderWidth })} />
        <SelectSetting id={`${prefix}-alignment`} label="Alignment" value={settings.alignment} options={alignments} onChange={(alignment) => onUpdate(section, { alignment: alignment as ButtonStyling['alignment'] })} />
      </div>
      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-slate-600">Corner Radius (px)</p>
        <CornerRadiusSettings
          idPrefix={`${prefix}-radius`}
          value={settings.cornerRadius}
          onChange={(updates) => onUpdate(section, { cornerRadius: { ...settings.cornerRadius, ...updates } })}
        />
      </div>
      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-slate-600">Margins (px)</p>
        <MarginSettings
          idPrefix={`${prefix}-margin`}
          value={settings.margins}
          onChange={(updates) => onUpdate(section, { margins: { ...settings.margins, ...updates } })}
        />
      </div>
    </StylingCard>
  )
}

function CrossButtonStyleCard({ settings, onUpdate }: {
  settings: StylingSettings['crossButton']
  onUpdate: <K extends keyof StylingSettings>(section: K, updates: Partial<StylingSettings[K]>) => void
}) {
  return (
    <StylingCard title="Cross Button Styling">
      <div className="mb-3">
        <ToggleSetting
          id="cross-button-enabled"
          label={settings.enabled ? 'Enabled' : 'Disabled'}
          checked={settings.enabled}
          onChange={(enabled) => onUpdate('crossButton', { enabled })}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <SelectSetting id="cross-button-style" label="Cross Button Style" value={settings.style} options={crossButtonStyles} onChange={(style) => onUpdate('crossButton', { style })} />
        <ColorSetting id="cross-button-cross-color" label="Cross Color" value={settings.crossColor} onChange={(crossColor) => onUpdate('crossButton', { crossColor })} />
        <ColorSetting id="cross-button-fill-color" label="Fill Color" value={settings.fillColor} onChange={(fillColor) => onUpdate('crossButton', { fillColor })} />
        <ColorSetting id="cross-button-stroke-color" label="Stroke Color" value={settings.strokeColor} onChange={(strokeColor) => onUpdate('crossButton', { strokeColor })} />
        <NumberSetting id="cross-button-size" label="Size (px)" value={settings.size} min={1} onChange={(size) => onUpdate('crossButton', { size })} />
        <SettingField id="cross-button-custom-icon" label="Upload Custom Cross Icon">
          <input
            id="cross-button-custom-icon"
            type="file"
            accept="image/svg+xml,image/png,image/jpeg,.svg,.png,.jpg,.jpeg"
            onChange={(event) => onUpdate('crossButton', { customIcon: event.currentTarget.files?.[0] ?? null })}
            className="block w-full min-w-0 text-xs text-slate-600 file:mr-2 file:rounded-md file:border-0 file:bg-slate-100 file:px-2 file:py-2 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-200"
          />
          <p className="mt-1 truncate text-xs text-slate-500" title={settings.customIcon?.name}>
            {settings.customIcon?.name ?? 'No custom icon selected'}
          </p>
        </SettingField>
      </div>
      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-slate-600">Margins (px)</p>
        <MarginSettings
          idPrefix="cross-button-margin"
          value={settings.margins}
          onChange={(updates) => onUpdate('crossButton', { margins: { ...settings.margins, ...updates } })}
        />
      </div>
    </StylingCard>
  )
}

function ImageStyleCard({ settings, onUpdate }: {
  settings: StylingSettings['image']
  onUpdate: <K extends keyof StylingSettings>(section: K, updates: Partial<StylingSettings[K]>) => void
}) {
  return (
    <StylingCard title="Image Styling">
      <div className="grid grid-cols-2 gap-3">
        <NumberSetting id="image-width" label="Width (px)" value={settings.width} min={0} onChange={(width) => onUpdate('image', { width })} />
        <NumberSetting id="image-height" label="Height (px)" value={settings.height} min={0} onChange={(height) => onUpdate('image', { height })} />
      </div>
      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-slate-600">Margins (px)</p>
        <MarginSettings
          idPrefix="image-margin"
          value={settings.margins}
          onChange={(updates) => onUpdate('image', { margins: { ...settings.margins, ...updates } })}
        />
      </div>
    </StylingCard>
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
    <section className="space-y-5 rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] sm:p-6">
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
    <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="border-b border-slate-100 pb-3 text-sm font-semibold tracking-wide text-slate-800">Question {number}</h3>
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
              className="shrink-0 rounded-lg border border-[#b87958]/40 bg-[#b87958]/5 px-3 py-2 text-sm font-medium text-[#9b6043] hover:bg-[#b87958]/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Delete
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onAddOption(question.id)}
          className="rounded-lg border border-[#315c45]/20 bg-[#e4ede4] px-3.5 py-2.5 text-sm font-semibold text-[#315c45] hover:bg-[#d7e5d8]"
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
      <section className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
        <div>
          <h4 className="text-sm font-medium text-slate-800">Additional Comments</h4>
          <p className="mt-0.5 text-xs text-slate-500">Allow respondents to leave a comment.</p>
        </div>
        <label className="inline-flex shrink-0 items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={question.additionalComments}
            onChange={(event) => onAdditionalCommentsChange(question.id, event.currentTarget.checked)}
            className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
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
          <div className="grid gap-4 rounded-lg border border-[#315c45]/20 bg-[#e4ede4]/60 p-4 sm:grid-cols-2">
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
  stylingSettings,
  onStylingUpdate,
  onAppearanceRadiusChange,
  onTitleMarginsChange,
  onSubtitleMarginsChange,
  onOptionRadiusChange,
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
  stylingSettings: StylingSettings
  onStylingUpdate: <K extends keyof StylingSettings>(section: K, updates: Partial<StylingSettings[K]>) => void
  onAppearanceRadiusChange: (updates: Partial<CornerRadius>) => void
  onTitleMarginsChange: (updates: Partial<Margins>) => void
  onSubtitleMarginsChange: (updates: Partial<Margins>) => void
  onOptionRadiusChange: (updates: Partial<CornerRadius>) => void
}) {
  const isContentTab = activeTab === 'content'
  const pageCount = questions.length

  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 xl:flex xl:h-full xl:min-h-0 xl:flex-col">
      <EditorTabs activeTab={activeTab} onTabChange={onTabChange} />
      <div
        id="editor-panel"
        role="tabpanel"
        aria-labelledby={`${activeTab}-tab`}
        tabIndex={0}
        className="py-7 xl:min-h-0 xl:flex-1 xl:overflow-y-auto panel-scroll"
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
          <StylingWorkspace
            settings={stylingSettings}
            onUpdate={onStylingUpdate}
            onAppearanceRadiusChange={onAppearanceRadiusChange}
            onTitleMarginsChange={onTitleMarginsChange}
            onSubtitleMarginsChange={onSubtitleMarginsChange}
            onOptionRadiusChange={onOptionRadiusChange}
          />
        )}
      </div>
    </section>
  )
}

function useObjectUrl(file: File | null) {
  const [url, setUrl] = useState<string | null>(null)

  useEffect(() => {
    if (!file) {
      setUrl(null)
      return
    }

    const objectUrl = URL.createObjectURL(file)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  return url
}

function cssMargins(margins: Margins): CSSProperties {
  return {
    marginTop: margins.top,
    marginBottom: margins.bottom,
    marginLeft: margins.left,
    marginRight: margins.right,
  }
}

function cssAlignment(alignment: 'Left' | 'Center' | 'Right') {
  return alignment.toLowerCase() as 'left' | 'center' | 'right'
}

function rgbaColor(color: string, opacity: number) {
  const hex = color.replace('#', '')
  if (hex.length !== 6) return color
  const red = Number.parseInt(hex.slice(0, 2), 16)
  const green = Number.parseInt(hex.slice(2, 4), 16)
  const blue = Number.parseInt(hex.slice(4, 6), 16)
  return `rgba(${red}, ${green}, ${blue}, ${Math.min(100, Math.max(0, opacity)) / 100})`
}

function MobilePreview({ questions, thankYouSettings, stylingSettings }: {
  questions: QuestionData[]
  thankYouSettings: ThankYouPageSettings
  stylingSettings: StylingSettings
}) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [showThankYouPage, setShowThankYouPage] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number[]>>({})
  const [comments, setComments] = useState<Record<number, string>>({})
  const [displayReady, setDisplayReady] = useState(stylingSettings.appearance.displayDelay <= 0)
  const [animationData, setAnimationData] = useState<Record<string, unknown> | null>(null)
  const mediaUrl = useObjectUrl(thankYouSettings.mediaFile)
  const customIconUrl = useObjectUrl(stylingSettings.crossButton.customIcon)
  const currentQuestion = questions[questionIndex]
  const isCheckboxLayout = stylingSettings.optionList.layout === 'Checkbox Style'
  const mediaExtension = thankYouSettings.mediaFile?.name.split('.').pop()?.toLowerCase()

  useEffect(() => {
    if (questionIndex >= questions.length) {
      setQuestionIndex(Math.max(0, questions.length - 1))
      setShowThankYouPage(false)
    }
  }, [questionIndex, questions.length])

  useEffect(() => {
    const delay = stylingSettings.appearance.displayDelay
    if (delay <= 0) {
      setDisplayReady(true)
      return
    }

    setDisplayReady(false)
    const timer = window.setTimeout(() => setDisplayReady(true), delay * 1000)
    return () => window.clearTimeout(timer)
  }, [questionIndex, showThankYouPage, stylingSettings.appearance.displayDelay])

  useEffect(() => {
    let cancelled = false
    setAnimationData(null)

    if (thankYouSettings.mediaFile && mediaExtension === 'json') {
      thankYouSettings.mediaFile.text()
        .then((contents) => {
          if (!cancelled) setAnimationData(JSON.parse(contents) as Record<string, unknown>)
        })
        .catch(() => {
          if (!cancelled) setAnimationData(null)
        })
    }

    return () => { cancelled = true }
  }, [thankYouSettings.mediaFile, mediaExtension])

  function toggleOption(optionId: number) {
    if (!currentQuestion) return
    setSelectedOptions((current) => {
      const selected = current[currentQuestion.id] ?? []
      const nextSelected = isCheckboxLayout
        ? selected.includes(optionId) ? selected.filter((id) => id !== optionId) : [...selected, optionId]
        : [optionId]
      return { ...current, [currentQuestion.id]: nextSelected }
    })
  }

  function advancePreview() {
    if (!currentQuestion) return
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((index) => index + 1)
    } else if (thankYouSettings.enabled) {
      setShowThankYouPage(true)
    }
  }

  const appearance = stylingSettings.appearance
  const titleStyle = stylingSettings.questionTitle
  const subtitleStyle = stylingSettings.subtitle
  const optionListStyle = stylingSettings.optionList
  const ctaStyle = stylingSettings.ctaButton
  const crossStyle = stylingSettings.crossButton
  const thankYouButtonStyle = stylingSettings.thankYouButton
  const surveyStyle: CSSProperties = {
    backgroundColor: appearance.backgroundColor,
    borderRadius: `${appearance.cornerRadius.topLeft}px ${appearance.cornerRadius.topRight}px ${appearance.cornerRadius.bottomRight}px ${appearance.cornerRadius.bottomLeft}px`,
    minHeight: '100%',
  }

  function renderCrossButton() {
    if (!crossStyle.enabled) return null
    return (
      <div className="flex justify-end" style={cssMargins(crossStyle.margins)}>
        <span
          className="flex shrink-0 items-center justify-center"
          style={{ width: crossStyle.size, height: crossStyle.size, color: crossStyle.crossColor }}
          aria-hidden="true"
        >
          {customIconUrl ? (
            <img src={customIconUrl} alt="" className="h-full w-full object-contain" />
          ) : (
            <svg viewBox="0 0 24 24" width={crossStyle.size} height={crossStyle.size} aria-hidden="true">
              {crossStyle.style === 'Circle X' && (
                <circle cx="12" cy="12" r="10" fill={crossStyle.fillColor} stroke={crossStyle.strokeColor} strokeWidth="1.5" />
              )}
              <path
                d="M7 7l10 10M17 7L7 17"
                fill="none"
                stroke={crossStyle.crossColor}
                strokeWidth={crossStyle.style === 'Rounded X' ? 2.5 : 2}
                strokeLinecap={crossStyle.style === 'Rounded X' ? 'round' : 'square'}
              />
            </svg>
          )}
        </span>
      </div>
    )
  }

  function renderButton(style: ButtonStyling, text: string, onClick: () => void, id: string) {
    const button: CSSProperties = {
      width: style.fullWidth ? '100%' : style.width,
      maxWidth: '100%',
      height: style.height,
      boxSizing: 'border-box',
      border: `${style.borderWidth}px solid ${style.borderColor}`,
      borderRadius: `${style.cornerRadius.topLeft}px ${style.cornerRadius.topRight}px ${style.cornerRadius.bottomRight}px ${style.cornerRadius.bottomLeft}px`,
      backgroundColor: style.backgroundColor,
      color: style.textColor,
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      fontStyle: style.fontStyle.toLowerCase() as 'normal' | 'italic',
      ...cssMargins(style.margins),
    }
    const justify = style.alignment === 'Left' ? 'justify-start' : style.alignment === 'Right' ? 'justify-end' : 'justify-center'

    return (
      <div className={`flex ${justify}`}>
        <button id={id} type="button" onClick={onClick} style={button} className="overflow-hidden px-3 font-medium">
          {text.trim() || 'Continue'}
        </button>
      </div>
    )
  }

  function renderThankYouPage() {
    const thankYouTitle = stylingSettings.thankYouTitle
    const thankYouSubtitle = stylingSettings.thankYouSubtitle
    const imageStyle = stylingSettings.image
    const imageMargins = cssMargins(imageStyle.margins)

    return (
      <>
        {renderCrossButton()}
        {thankYouSettings.mediaFile && mediaUrl && (
          <div className="flex justify-center" style={imageMargins}>
            {['png', 'jpg', 'jpeg', 'gif'].includes(mediaExtension ?? '') ? (
              <img
                src={mediaUrl}
                alt="Thank you page media"
                style={{ width: imageStyle.width, height: imageStyle.height, maxWidth: '100%', objectFit: 'contain' }}
              />
            ) : mediaExtension === 'json' && animationData ? (
              <div style={{ width: imageStyle.width, height: imageStyle.height, maxWidth: '100%' }}>
                <Lottie src={animationData} loop className="h-full w-full" />
              </div>
            ) : mediaExtension === 'lottie' ? (
              <p className="text-center text-xs text-slate-500">Lottie preview requires a JSON animation file.</p>
            ) : null}
          </div>
        )}
        <h3
          style={{ color: thankYouTitle.color, fontFamily: thankYouTitle.fontFamily, fontSize: thankYouTitle.fontSize, fontStyle: thankYouTitle.fontStyle.toLowerCase() as 'normal' | 'italic', textAlign: cssAlignment(thankYouTitle.alignment), ...cssMargins(thankYouTitle.margins) }}
          className="font-semibold"
        >
          {thankYouSettings.title || 'Thank You'}
        </h3>
        <p
          style={{ color: thankYouSubtitle.color, fontFamily: thankYouSubtitle.fontFamily, fontSize: thankYouSubtitle.fontSize, fontStyle: thankYouSubtitle.fontStyle.toLowerCase() as 'normal' | 'italic', textAlign: cssAlignment(thankYouSubtitle.alignment), ...cssMargins(thankYouSubtitle.margins) }}
        >
          {thankYouSettings.description || 'Your response has been recorded.'}
        </p>
        {renderButton(thankYouButtonStyle, thankYouSettings.buttonText, () => {}, 'preview-thank-you-button')}
      </>
    )
  }

  function renderQuestion() {
    if (!currentQuestion) return <p className="text-center text-xs text-slate-500">Add a survey question to preview it.</p>

    const savedSelections = selectedOptions[currentQuestion.id] ?? []
    const questionSelections = isCheckboxLayout ? savedSelections : savedSelections.slice(-1)
    const ctaTextStyle = {
      color: titleStyle.color,
      fontFamily: titleStyle.fontFamily,
      fontSize: titleStyle.fontSize,
      fontWeight: titleStyle.bold ? 'bold' : titleStyle.fontWeight,
      fontStyle: titleStyle.italic ? 'italic' : 'normal',
      textDecoration: titleStyle.underline ? 'underline' : 'none',
      textAlign: cssAlignment(titleStyle.alignment),
      ...cssMargins(titleStyle.margins),
    } satisfies CSSProperties
    const subtitleTextStyle: CSSProperties = {
      color: subtitleStyle.color,
      fontFamily: subtitleStyle.fontFamily,
      fontSize: subtitleStyle.fontSize,
      fontWeight: subtitleStyle.fontWeight,
      fontStyle: subtitleStyle.fontStyle.toLowerCase() as 'normal' | 'italic',
      textAlign: cssAlignment(subtitleStyle.alignment),
      ...cssMargins(subtitleStyle.margins),
    }
    const alternativeLayout = optionListStyle.layout === 'Alternative Layout'
    const filledLayout = optionListStyle.layout === 'Filled Option'

    return (
      <>
        {renderCrossButton()}
        <h3 style={ctaTextStyle} className="break-words">
          {currentQuestion.title || `Question ${questionIndex + 1}`}
        </h3>
        {currentQuestion.description && <p style={subtitleTextStyle} className="break-words">{currentQuestion.description}</p>}
        <div className={`mt-3 grid gap-2 ${alternativeLayout ? 'grid-cols-2' : 'grid-cols-1'}`} style={{ rowGap: optionListStyle.optionSpacing }}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = questionSelections.includes(option.id)
            const optionStyle = isSelected ? stylingSettings.selectedOption : stylingSettings.unselectedOption
            const optionAppearance: CSSProperties = {
              minHeight: optionListStyle.optionHeight,
              border: `${optionStyle.borderWidth}px solid ${optionStyle.borderColor}`,
              borderRadius: `${optionListStyle.cornerRadius.topLeft}px ${optionListStyle.cornerRadius.topRight}px ${optionListStyle.cornerRadius.bottomRight}px ${optionListStyle.cornerRadius.bottomLeft}px`,
              backgroundColor: optionStyle.backgroundColor,
              color: optionStyle.textColor,
              fontSize: optionStyle.fontSize,
              fontWeight: optionStyle.fontWeight,
              fontStyle: optionStyle.fontStyle.toLowerCase() as 'normal' | 'italic',
              textAlign: cssAlignment(optionStyle.alignment),
              paddingLeft: optionListStyle.bulletSpacing,
              paddingRight: optionListStyle.bulletSpacing,
            }

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleOption(option.id)}
                style={optionAppearance}
                className="flex w-full items-center gap-2.5 px-2 py-2 transition-colors"
              >
                {!filledLayout && (
                  <span
                    aria-hidden="true"
                    className="flex shrink-0 items-center justify-center border"
                    style={{
                      width: 15,
                      height: 15,
                      borderColor: optionStyle.borderColor,
                      borderRadius: isCheckboxLayout ? 3 : '50%',
                      backgroundColor: isSelected ? optionStyle.borderColor : 'transparent',
                      color: '#ffffff',
                    }}
                  >
                    {isSelected && <span className="text-[10px] leading-none">{isCheckboxLayout ? '✓' : '•'}</span>}
                  </span>
                )}
                <span className="min-w-0 flex-1 break-words">{option.value || `Option ${index + 1}`}</span>
              </button>
            )
          })}
        </div>
        {currentQuestion.additionalComments && (
          <textarea
            aria-label="Additional comments"
            placeholder="Additional comments"
            value={comments[currentQuestion.id] ?? ''}
            onChange={(event) => setComments((current) => ({ ...current, [currentQuestion.id]: event.currentTarget.value }))}
            style={{
              border: `${stylingSettings.additionalComments.borderWidth}px solid ${stylingSettings.additionalComments.borderColor}`,
              backgroundColor: stylingSettings.additionalComments.backgroundColor,
              color: stylingSettings.additionalComments.textColor,
              fontSize: stylingSettings.additionalComments.fontSize,
              fontWeight: stylingSettings.additionalComments.fontWeight,
              fontStyle: stylingSettings.additionalComments.fontStyle.toLowerCase() as 'normal' | 'italic',
              textAlign: cssAlignment(stylingSettings.additionalComments.alignment),
            }}
            className="mt-3 min-h-16 w-full resize-none rounded-md p-2 outline-none"
          />
        )}
        {renderButton(ctaStyle, currentQuestion.submitButtonText, advancePreview, 'preview-submit-button')}
      </>
    )
  }

  return (
    <aside aria-label="Mobile preview panel" tabIndex={0} className="flex min-w-0 flex-col items-center rounded-2xl border border-slate-200 bg-slate-100/70 px-4 py-6 shadow-sm sm:px-6 xl:h-full xl:min-h-0 xl:overflow-y-auto panel-scroll">
      <div className="w-full text-left">
        <h2 className="text-sm font-semibold text-slate-900">Mobile preview</h2>
        <p className="mt-1 text-xs text-slate-500">Preview updates as you edit</p>
      </div>
      <div className="mt-6 flex h-[min(42rem,75vh)] min-h-[38rem] w-[min(21rem,100%)] max-w-full flex-col overflow-hidden rounded-[2.25rem] border-[7px] border-slate-800 bg-white shadow-[0_8px_24px_rgba(41,51,45,0.16)]">
        <div className="flex h-7 shrink-0 items-center justify-center bg-slate-800">
          <div className="h-1.5 w-14 rounded-full bg-slate-600" />
        </div>
        <div
          className="min-h-0 flex-1 overflow-y-auto p-3"
          style={{ backgroundColor: rgbaColor(appearance.backdropColor, appearance.backdropOpacity) }}
        >
          <div style={surveyStyle} className="break-words p-3">
            {displayReady ? showThankYouPage && thankYouSettings.enabled ? renderThankYouPage() : renderQuestion() : (
              <p className="py-8 text-center text-xs text-slate-500">Your survey will appear shortly.</p>
            )}
          </div>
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
  const [stylingSettings, setStylingSettings] = useState<StylingSettings>(initialStylingSettings)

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

  function updateStylingSection<K extends keyof StylingSettings>(
    section: K,
    updates: Partial<StylingSettings[K]>,
  ) {
    setStylingSettings((current) => ({
      ...current,
      [section]: { ...current[section], ...updates },
    }))
  }

  function updateAppearanceRadius(updates: Partial<CornerRadius>) {
    setStylingSettings((current) => ({
      ...current,
      appearance: {
        ...current.appearance,
        cornerRadius: { ...current.appearance.cornerRadius, ...updates },
      },
    }))
  }

  function updateTitleMargins(updates: Partial<Margins>) {
    setStylingSettings((current) => ({
      ...current,
      questionTitle: {
        ...current.questionTitle,
        margins: { ...current.questionTitle.margins, ...updates },
      },
    }))
  }

  function updateSubtitleMargins(updates: Partial<Margins>) {
    setStylingSettings((current) => ({
      ...current,
      subtitle: {
        ...current.subtitle,
        margins: { ...current.subtitle.margins, ...updates },
      },
    }))
  }

  function updateOptionRadius(updates: Partial<CornerRadius>) {
    setStylingSettings((current) => ({
      ...current,
      optionList: {
        ...current.optionList,
        cornerRadius: { ...current.optionList.cornerRadius, ...updates },
      },
    }))
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="mx-auto flex h-[4.5rem] max-w-[1800px] items-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Survey Campaign Builder
          </h1>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-[1800px] grid-cols-1 items-start gap-5 px-4 py-5 sm:gap-6 sm:px-6 sm:py-8 lg:px-8 xl:h-[calc(100dvh-4.5rem)] xl:grid-cols-[minmax(0,1.85fr)_minmax(22rem,1fr)] xl:grid-rows-[minmax(0,1fr)] xl:items-stretch xl:gap-7 xl:overflow-hidden 2xl:gap-9">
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
          stylingSettings={stylingSettings}
          onStylingUpdate={updateStylingSection}
          onAppearanceRadiusChange={updateAppearanceRadius}
          onTitleMarginsChange={updateTitleMargins}
          onSubtitleMarginsChange={updateSubtitleMargins}
          onOptionRadiusChange={updateOptionRadius}
        />
        <MobilePreview
          questions={questions}
          thankYouSettings={thankYouSettings}
          stylingSettings={stylingSettings}
        />
      </main>
    </div>
  )
}

export default App
