// Anything on the page can open a document on the board: openDoc('vsit-lor1')
export const openDoc = (slug) => window.dispatchEvent(new CustomEvent('open-doc', { detail: slug }))
