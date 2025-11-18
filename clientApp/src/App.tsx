import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './components/Home';
import ProjectDetail from './components/ProjectDetail';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project-detail" element={<ProjectDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
