import { useDispatch, useSelector } from 'react-redux'
import FileTree from './FileTree'
import FileContent from './FileContent'
import SearchBar from './SearchBar'
import { setSearch } from '../features/files/filesSlice'

export default function FileExplorer() {
  const dispatch = useDispatch()
  const { structure, search } = useSelector(state => state.files)

  const filterTree = (items, term) => {
    if (!term) return items
    const t = term.toLowerCase()
    const walk = arr => arr.map(i => {
      if (i.type === 'folder') {
        const children = i.children ? walk(i.children) : []
        const match = i.name.toLowerCase().includes(t)
        const kept = children.filter(Boolean)
        if (match || kept.length) return { ...i, open: true, children: kept }
        return null
      }
      return i.name.toLowerCase().includes(t) ? i : null
    }).filter(Boolean)
    return walk(items)
  }

  const filtered = filterTree(structure, search)
  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-1/3 border-r p-4 overflow-y-auto">
        <div className="mb-3">
          <SearchBar value={search} onChange={v => dispatch(setSearch(v))} />
        </div>
        <FileTree data={filtered} search={search} />
      </div>
      <div className="flex-1 p-4">
        <FileContent />
      </div>
    </div>
  )
}

