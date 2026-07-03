import React from 'react'
import ECommerceDemo from './ECommerceDemo'
import './styles/index.css'
import './styles/App.css'
function App() { return <ECommerceDemo onBack={() => window.history.back()} /> }
export default App
