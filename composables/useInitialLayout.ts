// Reserve space below the fold only on a direct page load. Client-side
// navigation and anchor jumps use the normal, fully measured layout.
export function useInitialLayout() {
  const pending = ref(import.meta.server || useNuxtApp().isHydrating)
  if (pending.value) onMounted(() => { pending.value = false })
  return pending
}
