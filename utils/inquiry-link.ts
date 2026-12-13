// Keep the form anchor and enough context for direct visits and new tabs.
// The contact page resolves names from the public catalogue, never from a URL.
export const inquiryLink = (type: string, from: string) => ({
  path: '/contact',
  query: { type, from },
  hash: '#inquiry-form',
})
