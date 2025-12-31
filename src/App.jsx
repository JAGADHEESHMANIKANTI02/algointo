import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import History from './components/History'
import Logs from './components/Logs'
function App() {
    return (
        <BrowserRouter >
        <Routes >
            <Route path="/" element={<Dashboard />} />  
            <Route path="/history" element={<History />} /> 
            <Route path="/logs" element={<Logs   />} /> 
        </Routes>
        </BrowserRouter>
        
    )
}

export default App
