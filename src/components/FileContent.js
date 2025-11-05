import { useSelector } from 'react-redux'

export default function FileContent() {
  const file = useSelector(state => state.files.selectedFile)
  if (!file || file.type !== 'file') return <div className="text-gray-400">Select a file to view</div>
  return (
    <div className="p-4 bg-white rounded shadow text-sm">
      <div className="font-semibold mb-2">{file.name}</div>
      <div className="whitespace-pre-wrap">{file.content}</div>
    </div>
  )
}

