import { CategoryId, PromptSource } from '../domain/models'
import { defineDefaultPrompts } from './defineDefaultPrompts'

export const HARD_DEFAULT_PROMPTS = defineDefaultPrompts([
  {
    id: 'hard-01',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: { lt: 'Meška', en: 'Bear' },
  },
  {
    id: 'hard-02',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: { lt: 'Judanti dekoracija', en: 'Moving decoration' },
  },
  {
    id: 'hard-03',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: { lt: 'Kalėdinė muzika', en: 'Christmas music' },
  },
  {
    id: 'hard-04',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Visas namas apkarstytas lemputėmis',
      en: 'Entire house covered in lights',
    },
  },
  {
    id: 'hard-05',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: { lt: 'Kalėdų senelis ant kopėčių', en: 'Santa Claus on a ladder' },
  },
  {
    id: 'hard-06',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Daugiau nei penkios papuoštos eglutės viename kieme',
      en: 'More than five decorated Christmas trees in one yard',
    },
  },
  {
    id: 'hard-07',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Eglutė su bent trim skirtingom lemputėm',
      en: 'Christmas tree with at least three different types of lights',
    },
  },
  {
    id: 'hard-08',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Eglutė tik iš lempučių',
      en: 'Christmas tree made entirely of lights',
    },
  },
  {
    id: 'hard-09',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Papuošta bent 2 metrų aukščio eglutė',
      en: 'Decorated Christmas tree at least 2 metres tall',
    },
  },
  {
    id: 'hard-10',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Bent trys elniai viename kieme',
      en: 'At least three reindeer in one yard',
    },
  },
  {
    id: 'hard-11',
    categoryId: CategoryId.Hard,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Eglutė su papuošta viršūne',
      en: 'Christmas tree with a decorated top',
    },
  },
])
