export type NoteCategory =
  | 'Engineering'
  | 'AI'
  | 'Product Thinking'
  | 'Experiments'
  | 'Lessons Learned'

export type NoteBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'list'; items: string[] }

export interface EngineeringNote {
  slug: string
  title: string
  category: NoteCategory
  publishedAt: string
  summary: string
  blocks: NoteBlock[]
  relatedSlugs?: string[]
}

export const noteCategories: NoteCategory[] = [
  'Engineering',
  'AI',
  'Product Thinking',
  'Experiments',
  'Lessons Learned',
]

export function calculateReadingTime(blocks: NoteBlock[]): number {
  const words = blocks.reduce((total, block) => {
    if (block.type === 'paragraph' || block.type === 'heading') {
      return total + block.text.trim().split(/\s+/).filter(Boolean).length
    }
    if (block.type === 'code') {
      return total + block.code.trim().split(/\s+/).filter(Boolean).length
    }
    if (block.type === 'list') {
      return total + block.items.join(' ').trim().split(/\s+/).filter(Boolean).length
    }
    return total
  }, 0)

  return Math.max(1, Math.ceil(words / 200))
}

/**
 * Intentionally empty until genuine engineering notes are authored and dated.
 * Never add fabricated articles or synthetic publication dates.
 * See docs/ADDING_CONTENT.md for the schema to publish a new build note.
 */
export const engineeringNotes: EngineeringNote[] = []
