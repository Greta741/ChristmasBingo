import { CategoryId, PromptSource } from '../domain/models'
import { defineDefaultPrompts } from './defineDefaultPrompts'

export const EASY_DEFAULT_PROMPTS = defineDefaultPrompts([
  {
    id: 'easy-01',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Kalėdų Senelis', en: 'Santa Claus' },
  },
  {
    id: 'easy-02',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Elnias', en: 'Reindeer' },
  },
  {
    id: 'easy-03',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Šviečianti žvaigždė', en: 'Illuminated star' },
  },
  {
    id: 'easy-04',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Lauke papuošta eglutė',
      en: 'Decorated outdoor Christmas tree',
    },
  },
  {
    id: 'easy-05',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Snaigės dekoracija', en: 'Snowflake decoration' },
  },
  {
    id: 'easy-06',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Papuoštas langas', en: 'Decorated window' },
  },
  {
    id: 'easy-07',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Lemputėmis papuoštas namo stogas',
      en: 'House roof decorated with lights',
    },
  },
  {
    id: 'easy-08',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Žvakė lange', en: 'Candle in a window' },
  },
  {
    id: 'easy-09',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Kalėdinis vainikas ant durų',
      en: 'Christmas wreath on a door',
    },
  },
  {
    id: 'easy-10',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Papuoštas balkonas', en: 'Decorated balcony' },
  },
  {
    id: 'easy-11',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Dvi dekoracijos viename lange',
      en: 'Two decorations in one window',
    },
  },
  {
    id: 'easy-12',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Girlianda tik su spalvotomis lemputėmis',
      en: 'String lights with only multicoloured bulbs',
    },
  },
  {
    id: 'easy-13',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Girlianda tik su šiltai baltomis lemputėmis',
      en: 'String lights with only warm white bulbs',
    },
  },
  {
    id: 'easy-14',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Girlianda tik su šaltai baltomis lemputėmis',
      en: 'String lights with only cool white bulbs',
    },
  },

  {
    id: 'easy-15',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: {
      lt: 'Šviečiantys varvekliai nuo stogo',
      en: 'Glowing icicles hanging from a roof',
    },
  },
  {
    id: 'easy-16',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Papuošti laiptų turėklai', en: 'Decorated stair railings' },
  },
  {
    id: 'easy-17',
    categoryId: CategoryId.Easy,
    source: PromptSource.BuiltIn,
    text: { lt: 'Papuoštas krūmas', en: 'Decorated bush' },
  },
])
