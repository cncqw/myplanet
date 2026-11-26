import type { InjectionKey, Ref } from 'vue'

export const selectedCategoryKey: InjectionKey<Ref<string | null>> = Symbol('selectedCategory')
