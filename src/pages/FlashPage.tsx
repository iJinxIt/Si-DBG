import { useRef, useState } from 'react'
import CodeEditor from '../components/codeeditor'

function FlashPage() {
    const fileInput = useRef<HTMLInputElement>(null)
    const [file, setFile] = useState<File | null>(null)

    return (
        <>
            
            <button disabled={!file} onClick={() => { /* TODO: flashen */ }}>
                Flash
            </button>
            <div style={{ height: '70vh' }}>
                <CodeEditor />
            </div>
        </>
    )
}

export default FlashPage
