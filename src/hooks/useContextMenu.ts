import { nextTick, ref } from 'vue'

export function useContextMenu() {
  const dropdownMenuX = ref(0)
  const dropdownMenuY = ref(0)
  const dropdownShow = ref(false)

  function showMenu(e: MouseEvent) {
    e.preventDefault()
    dropdownShow.value = false
    nextTick().then(() => {
      dropdownShow.value = true
      dropdownMenuX.value = e.clientX
      dropdownMenuY.value = e.clientY
    })
  }

  function hideMenu() {
    dropdownShow.value = false
  }

  return {
    dropdownMenuX,
    dropdownMenuY,
    dropdownShow,
    showMenu,
    hideMenu,
  }
}
