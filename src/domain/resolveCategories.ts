import { DEFAULT_PROMPTS } from '../defaults'
import { DEFAULT_CATEGORY_ALLOCATION } from '../defaults/categoryAllocation'
import {
  CategoryId,
  type CategoriesState,
  type CategoryPreferences,
  type CategoryPreferencesState,
  type Prompt,
} from './models'

export function getCategoryPrompts(
  categoryId: CategoryId,
  preferences: CategoryPreferences,
): Prompt[] {
  const deleted = new Set(preferences.deletedBuiltInPromptIds)
  return [
    ...DEFAULT_PROMPTS.filter(
      (prompt) => prompt.categoryId === categoryId && !deleted.has(prompt.id),
    ).map((prompt) => ({ ...prompt, text: { ...prompt.text } })),
    ...preferences.customPrompts,
  ]
}

export function resolveCategories(
  preferences: CategoryPreferencesState,
): CategoriesState {
  return Object.fromEntries(
    Object.values(CategoryId).map((id) => {
      const prompts = getCategoryPrompts(id, preferences[id])
      return [
        id,
        { prompts, amount: Math.min(preferences[id].amount, prompts.length) },
      ]
    }),
  ) as CategoriesState
}

export function resetCategoryAmounts(
  categories: CategoryPreferencesState,
): void {
  for (const id of Object.values(CategoryId)) {
    categories[id].amount = Math.min(
      DEFAULT_CATEGORY_ALLOCATION[id],
      getCategoryPrompts(id, categories[id]).length,
    )
  }
}
