import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from './Components/Header'

export default function App() {
  
  return (
    <BrowserRouter>
      <Header/>
    </BrowserRouter>
  )
}
