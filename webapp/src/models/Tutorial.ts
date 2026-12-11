export type TutorialLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert'

export interface TutorialSection {
  heading: string
  body: string
  listItems?: string[]
  codeBlock?: string
  codeLang?: string
  note?: string
}

export interface TutorialChapter {
  title: string
  sections: TutorialSection[]
}

export interface TutorialAttachment {
  label: string
  url: string
  type: 'pdf' | 'md' | 'other'
  description?: string
}

export interface TutorialResource {
  label: string
  url: string
  description?: string
}

export interface Tutorial {
  id: string
  title: string
  date: string
  category: string
  level: TutorialLevel
  duration: string
  excerpt: string
  content: string
  tags: string[]
  author: string
  attachments?: TutorialAttachment[]
  resources?: TutorialResource[]
  chapters: TutorialChapter[]
}
