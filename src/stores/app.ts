import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', () => {
  const title = ref('Vite + Vue3 模板')

  function setTitle(next: string) {
    title.value = next
  }

  return { title, setTitle }
})
