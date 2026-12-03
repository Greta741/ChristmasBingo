import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { DEFAULT_CATEGORY_ALLOCATION } from '../../defaults'
import { DEFAULT_ALLOCATION_SIGNATURE } from '../../defaults/categoryAllocation'
import {
  CategoryId,
  PromptSource,
  CUSTOM_PROMPT_MAX_LENGTH,
  type CustomPrompt,
  type AppState,
  type Language,
} from '../../domain/models'
import { createId } from '../../services/createId'
import {
  getCategoryPrompts,
  resetCategoryAmounts,
} from '../../domain/resolveCategories'

const initialState: AppState = {
  allocationDefaultsSignature: DEFAULT_ALLOCATION_SIGNATURE,
  categories: {
    [CategoryId.Easy]: {
      customPrompts: [],
      deletedBuiltInPromptIds: [],
      amount: DEFAULT_CATEGORY_ALLOCATION[CategoryId.Easy],
    },
    [CategoryId.Medium]: {
      customPrompts: [],
      deletedBuiltInPromptIds: [],
      amount: DEFAULT_CATEGORY_ALLOCATION[CategoryId.Medium],
    },
    [CategoryId.Hard]: {
      customPrompts: [],
      deletedBuiltInPromptIds: [],
      amount: DEFAULT_CATEGORY_ALLOCATION[CategoryId.Hard],
    },
    [CategoryId.Funny]: {
      customPrompts: [],
      deletedBuiltInPromptIds: [],
      amount: DEFAULT_CATEGORY_ALLOCATION[CategoryId.Funny],
    },
  },
  language: null,
  freeCenter: true,
}

const appStateSlice = createSlice({
  name: 'appState',
  initialState,
  reducers: {
    addCustomPrompt: {
      prepare: (categoryId: CategoryId, text: string) => ({
        payload: {
          id: `custom-${createId()}`,
          categoryId,
          source: PromptSource.Custom,
          text: text.trim(),
        } as CustomPrompt,
      }),
      reducer: (state, action: PayloadAction<CustomPrompt>) => {
        const prompt = action.payload
        if (!prompt.text || prompt.text.length > CUSTOM_PROMPT_MAX_LENGTH)
          return
        state.categories[prompt.categoryId].customPrompts.push(prompt)
      },
    },
    deletePrompt: (
      state,
      action: PayloadAction<{ categoryId: CategoryId; promptId: string }>,
    ) => {
      const category = state.categories[action.payload.categoryId]
      const { categoryId, promptId } = action.payload
      const prompt = getCategoryPrompts(categoryId, category).find(
        (entry) => entry.id === promptId,
      )
      if (!prompt) return
      if (prompt.source === PromptSource.Custom) {
        category.customPrompts = category.customPrompts.filter(
          (entry) => entry.id !== promptId,
        )
      } else {
        category.deletedBuiltInPromptIds.push(promptId)
      }
      category.amount = Math.min(
        category.amount,
        getCategoryPrompts(categoryId, category).length,
      )
    },
    restoreCategoryDefaults: (state, action: PayloadAction<CategoryId>) => {
      const category = state.categories[action.payload]
      category.customPrompts = []
      category.deletedBuiltInPromptIds = []
      resetCategoryAmounts(state.categories)
      state.allocationDefaultsSignature = DEFAULT_ALLOCATION_SIGNATURE
    },
    setCategoryAmount: (
      state,
      action: PayloadAction<{ categoryId: CategoryId; amount: number }>,
    ) => {
      const selectedCategory = state.categories[action.payload.categoryId]
      const otherCategoriesAmount = Object.entries(state.categories).reduce(
        (total, [categoryId, category]) =>
          categoryId === action.payload.categoryId
            ? total
            : total + category.amount,
        0,
      )
      const maximumAmount = Math.min(
        getCategoryPrompts(action.payload.categoryId, selectedCategory).length,
        25 - otherCategoriesAmount,
      )

      selectedCategory.amount = Math.max(
        0,
        Math.min(action.payload.amount, maximumAmount),
      )
    },
    setLanguagePreference: (state, action: PayloadAction<Language | null>) => {
      state.language = action.payload
    },
    setFreeCenter: (state, action: PayloadAction<boolean>) => {
      state.freeCenter = action.payload
    },
  },
})

export const {
  addCustomPrompt,
  deletePrompt,
  restoreCategoryDefaults,
  setCategoryAmount,
  setLanguagePreference,
  setFreeCenter,
} = appStateSlice.actions
export const appStateReducer = appStateSlice.reducer
