import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Tanpa <StrictMode>: mount ganda di mode dev membuat Canvas WebGL (react-three-fiber)
// kehilangan konteks ("Context Lost"), sehingga galeri 3D kosong saat `npm run dev`.
createRoot(document.getElementById('root')!).render(<App />)
