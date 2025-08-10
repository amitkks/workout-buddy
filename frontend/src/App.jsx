import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./pages/Home.jsx"
import NavBar from "./components/navbar.jsx";

function App() {
  return <div className="App">
    <BrowserRouter>
    <NavBar />
    <div className="pages">
      <Routes>
        <Route path="/" element={<Home/>}/>
      </Routes>
    </div>
    </BrowserRouter>
  </div>
}

export default App
