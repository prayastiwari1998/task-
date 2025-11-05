import { configureStore } from '@reduxjs/toolkit'
import filesReducer from '../features/files/filesSlice'

export const store = configureStore({
  reducer: {
    files: filesReducer
  }
})

const save = () => {
  const state = store.getState()
  try {
    localStorage.setItem('files_structure_v1', JSON.stringify(state.files.structure))
  } catch {}
}

store.subscribe(save)

