/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

declare module '*.yml' {
  const content: Record<string, unknown>
  export default content
}

declare module '*.md' {
  const content: string
  export default content
}
