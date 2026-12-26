import { useEffect } from 'react'

// ---------------------------------------------------------------------------
// usePageMeta - give every page its own title and description.
//
// Why a hook and not react-helmet? For five pages we only need two tags, and a
// 12-line hook avoids another dependency. The tags are written into <head>
// whenever the page mounts, which is what search engines and browser tabs read.
//
// Usage inside a page component:
//   usePageMeta({
//     title: 'About ZAM Ice | Zam Pac Company Limited',
//     description: 'How Zam Pac Company Limited started, what we stand for...',
//   })
//
// Keeps titles under ~60 characters and descriptions under ~155 characters to
// avoid truncation in Google results.
// ---------------------------------------------------------------------------

export function usePageMeta({ title, description }) {
  useEffect(() => {
    // 1. Page title (browser tab + search result heading).
    const previousTitle = document.title
    if (title) document.title = title

    // 2. Meta description. index.html already has one, so we update it in place
    //    rather than adding a second tag.
    const tag = document.querySelector('meta[name="description"]')
    const previousDescription = tag?.getAttribute('content') ?? null
    if (description && tag) tag.setAttribute('content', description)

    // 3. When this page unmounts, restore what was there before.
    return () => {
      document.title = previousTitle
      if (tag && previousDescription !== null) tag.setAttribute('content', previousDescription)
    }
  }, [title, description])
}
