declare module 'dompurify' {
  const content: any
  export default content
}

declare module '@tanstack/react-router' {
  import React from 'react'
  export const RouterProvider: React.FC<any>
  export function createBrowserRouter(routes: any): any
  export const Link: React.FC<any>
}

declare module 'react-dom/client' {
  import React from 'react'
  export function createRoot(el: Element | DocumentFragment): { render: (node: React.ReactNode) => void }
}
