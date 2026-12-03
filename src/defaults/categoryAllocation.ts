import { CategoryId, type CategoryAllocation } from '../domain/models'

export const DEFAULT_CATEGORY_ALLOCATION: Readonly<CategoryAllocation> =
  Object.freeze({
    [CategoryId.Easy]: 9,
    [CategoryId.Medium]: 10,
    [CategoryId.Hard]: 4,
    [CategoryId.Funny]: 2,
  })

// Changes automatically when the default amounts change.
export const DEFAULT_ALLOCATION_SIGNATURE = Object.values(CategoryId)
  .map((id) => `${id}:${DEFAULT_CATEGORY_ALLOCATION[id]}`)
  .join('|')
