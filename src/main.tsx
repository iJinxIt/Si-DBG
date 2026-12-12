import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import { webflasherTheme } from './antd-theme'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider theme={webflasherTheme}>
      <RouterProvider router={router}/>
    </ConfigProvider>
  </StrictMode>,
)
