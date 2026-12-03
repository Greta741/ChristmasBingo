import { CategoryId, type CategoryAllocation } from '../domain/models'

export const DEFAULT_CATEGORY_ALLOCATION: Readonly<CategoryAllocation> =
  Object.freeze({
    [CategoryId.Easy]: 10,
    [CategoryId.Medium]: 9,
    [CategoryId.Hard]: 4,
    [CategoryId.Funny]: 2,
  })

// Changes automatically when the default amounts change.
export const DEFAULT_ALLOCATION_SIGNATURE = Object.values(CategoryId)
  .map((id) => `${id}:${DEFAULT_CATEGORY_ALLOCATION[id]}`)
  .join('|')
