import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PostsList } from './components/PostsList.jsx'
import { Demo } from './components/Demo.jsx'
import { HoverEffect } from './components/HoverEffect.jsx'
import { ViewportInfo } from './components/ViewportInfo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <p># Задание 1</p>
    <PostsList />
    <p># Задание 2</p>
    <Demo />
    <p># Задание 3</p>
    <HoverEffect />
    <p># Задание 4</p>
    <ViewportInfo />
  </StrictMode>,
)
