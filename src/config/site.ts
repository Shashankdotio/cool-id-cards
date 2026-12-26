export const SITE_NAME = 'cool id cards'
export const CREDIT_HANDLE = '@shashaaannk'
export const CREDIT_URL = 'https://instagram.com/shashaaannk'
// Where card suggestions are sent, e.g. https://formspree.io/f/<form id>.
// Read at build time, so redeploy after changing it.
export const FEEDBACK_ENDPOINT: string = import.meta.env.VITE_FEEDBACK_ENDPOINT ?? ''
