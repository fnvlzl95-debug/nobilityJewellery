import { computed, onMounted, ref, type Ref } from 'vue'

/**
 * A visitor can type before Vue reaches an SSR search input. Preserve that
 * draft through v-model binding, then update results after hydration so the
 * first client render still describes the server's list and result count.
 */
export function useSearchDraft(id: string, query: Ref<string>): Ref<string> {
  if (import.meta.server || !useNuxtApp().isHydrating) return query
  const input = document.getElementById(id)
  if (!(input instanceof HTMLInputElement) || input.value === input.defaultValue) return query

  const draft = ref<string | undefined>(input.value)
  onMounted(() => {
    query.value = input.value
    draft.value = undefined
  })
  return computed({
    get: () => draft.value ?? query.value,
    set: value => { query.value = value },
  })
}
