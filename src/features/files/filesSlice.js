import { createSlice } from '@reduxjs/toolkit'
import data from '../../data/mockData.json'

const load = () => {
  try {
    const raw = localStorage.getItem('files_structure_v1')
    if (raw) return JSON.parse(raw)
  } catch {}
  return data.structure
}

const initialState = {
  structure: load(),
  selectedFile: null,
  search: ''
}

const findItem = (arr, id) => {
  for (let i of arr) {
    if (i.id === id) return i
    if (i.children) {
      const found = findItem(i.children, id)
      if (found) return found
    }
  }
}

const filesSlice = createSlice({
  name: 'files',
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload
    },
    toggleFolder: (state, action) => {
      const item = findItem(state.structure, action.payload)
      if (item) item.open = !item.open
    },
    selectFile: (state, action) => {
      state.selectedFile = findItem(state.structure, action.payload)
    },
    moveItem: (state, action) => {
      const { sourceId, targetId } = action.payload
      const removeFromParent = (arr, id) => {
        for (let i = 0; i < arr.length; i++) {
          const it = arr[i]
          if (it.id === id) return arr.splice(i, 1)[0]
          if (it.children) {
            const res = removeFromParent(it.children, id)
            if (res) return res
          }
        }
      }
      const node = removeFromParent(state.structure, sourceId)
      const target = findItem(state.structure, targetId)
      if (node && target && target.type === 'folder') {
        target.children = target.children || []
        target.children.push(node)
        target.open = true
      }
    },
    addFile: (state, action) => {
      const { parentId, name, type } = action.payload
      const parent = findItem(state.structure, parentId)
      if (parent && parent.type === 'folder') {
        parent.children.push({
          id: Date.now(),
          name,
          type,
          content: type === 'file' ? '' : '',
          children: type === 'folder' ? [] : null
        })
      }
    },
    renameItem: (state, action) => {
      const { id, newName } = action.payload
      const item = findItem(state.structure, id)
      if (item) item.name = newName
    },
    deleteItem: (state, action) => {
      const remove = (arr, id) => arr.filter(i => {
        if (i.children) i.children = remove(i.children, id)
        return i.id !== id
      })
      state.structure = remove(state.structure, action.payload)
    }
  }
})

export const { setSearch, toggleFolder, selectFile, moveItem, addFile, renameItem, deleteItem } = filesSlice.actions
export default filesSlice.reducer

