import { createSelector } from '@reduxjs/toolkit'
import type { AppState } from '../../domain/models'
import { resolveCategories } from '../../domain/resolveCategories'

export const selectCategories = createSelector(
  [(state: AppState) => state.categories],
  resolveCategories,
)
