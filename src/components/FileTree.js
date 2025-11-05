import { useDispatch, useSelector } from 'react-redux'
import { toggleFolder, selectFile, deleteItem, renameItem, addFile, moveItem } from '../features/files/filesSlice'
import { useState } from 'react'

export default function FileTree({ data }) {
  const dispatch = useDispatch()
  const selected = useSelector(state => state.files.selectedFile?.id)
  const [showInput, setShowInput] = useState(false)
  const [newName, setNewName] = useState('')
  const [addMode, setAddMode] = useState(false)
  const [newItemName, setNewItemName] = useState('')
  const [error, setError] = useState('')

  const tryRename = (id) => {
    const value = newName.trim()
    if (!value) { setError('Enter a name'); return }
    dispatch(renameItem({ id, newName: value }))
    setShowInput(false)
    setNewName('')
    setError('')
  }

  const tryAdd = (parentId, type) => {
    const value = newItemName.trim()
    if (!value) { setError('Enter a name'); return }
    dispatch(addFile({ parentId, name: value, type }))
    setAddMode(false)
    setNewItemName('')
    setError('')
  }

  return (
    <div className="ml-4">
      {data.map(item => (
        <div key={item.id}>
          <div
            className={`flex items-center gap-2 text-sm p-1 rounded transition-colors ${selected===item.id? 'bg-violet-50 text-violet-700' : 'hover:bg-gray-100'}`}
            draggable
            onDragStart={e => e.dataTransfer.setData('text/plain', String(item.id))}
            onDragOver={e => item.type === 'folder' ? e.preventDefault() : undefined}
            onDrop={e => {
              const sourceId = Number(e.dataTransfer.getData('text/plain'))
              if (item.type === 'folder' && sourceId !== item.id) dispatch(moveItem({ sourceId, targetId: item.id }))
            }}
          >
            {item.type === 'folder' ? (
              <button onClick={() => dispatch(toggleFolder(item.id))} className="cursor-pointer w-5 h-5">
                {item.open ? <FolderOpenIcon/> : <FolderIcon/>}
              </button>
            ) : (
              <button onClick={() => dispatch(selectFile(item.id))} className="cursor-pointer w-5 h-5">
                <FileIcon/>
              </button>
            )}
            {showInput === item.id ? (
              <input
                value={newName}
                onChange={e => setNewName(e.target.value)}
                onBlur={() => tryRename(item.id)}
                className="border p-0.5 text-xs rounded"
                autoFocus
              />
            ) : (
              <span onClick={() => dispatch(selectFile(item.id))}>{item.name}</span>
            )}
            <div className="ml-auto flex gap-1">
              <button onClick={() => setShowInput(item.id)} className="text-xs px-1 w-5 h-5 text-orange-500 hover:text-orange-600"><EditIcon/></button>
              <button onClick={() => dispatch(deleteItem(item.id))} className="text-xs px-1 w-5 h-5 text-gray-500 hover:text-gray-700"><TrashIcon/></button>
              {item.type === 'folder' && (
                <button onClick={() => { setAddMode(item.id); setError('') }} className="text-xs px-1 w-5 h-5 text-violet-600 hover:text-violet-700"><PlusIcon/></button>
              )}
            </div>
          </div>
          {addMode === item.id && (
            <div className="ml-6 flex items-center gap-1 py-1">
              <input
                value={newItemName}
                onChange={e => setNewItemName(e.target.value)}
                className="border p-0.5 text-xs rounded"
                placeholder="Name"
              />
              <button onClick={() => tryAdd(item.id, 'file')} className="text-xs px-2 bg-gray-100 rounded">File</button>
              <button onClick={() => tryAdd(item.id, 'folder')} className="text-xs px-2 bg-gray-100 rounded">Folder</button>
            </div>
          )}
          {error && (addMode === item.id || showInput === item.id) && (
            <div className="ml-6 text-xs text-red-500">{error}</div>
          )}
          {item.children && item.open && <FileTree data={item.children} />}
        </div>
      ))}
    </div>
  )
}

function FolderIcon(){
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
      <path d="M3 6h6l2 2h10v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z" fill="#FACC15" stroke="#EAB308"/>
    </svg>
  )
}
function FolderOpenIcon(){
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
      <path d="M3 7h6l2 2h10v2H7a2 2 0 0 0-2 1L3 17V7z" fill="#FDE68A" stroke="#F59E0B"/>
      <path d="M5 12h16l-2 5a2 2 0 0 1-1.87 1.25H4.87A2 2 0 0 1 3 16.75L5 12z" fill="#F59E0B"/>
    </svg>
  )
}
function FileIcon(){
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" fill="#E5E7EB" stroke="#9CA3AF"/>
      <path d="M14 3v5h5" stroke="#9CA3AF"/>
    </svg>
  )
}
function EditIcon(){
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
    </svg>
  )
}
function TrashIcon(){
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M6 7h12l-1 13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7zm2-3h8l1 2H7l1-2z"/>
    </svg>
  )
}
function PlusIcon(){
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M11 5h2v14h-2zM5 11h14v2H5z"/>
    </svg>
  )
}

