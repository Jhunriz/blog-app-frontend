import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppRoute from './routes/AppRoute';

function App() {
  return (
    <>
      <Router>
        <Routes>
          {AppRoute.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Routes>
      </Router>
    </>
  )
}

export default App
