import {Route, BrowserRouter as Router, Routes} from "react-router-dom"

import './App.css'

import HomePage from './Pages/Home/home'
import PokemonDescription from "./Pages/pokemonDetails/pokemonDescription"
import Footer from './components/Footer/Footer'

function App() {

  return (
    <Router>
      <>
        <div className="separador">
          <Routes>
            <Route
              path='/'
              element={<HomePage/>}
            >

            </Route>
            <Route
              path="/pokemon/:id"
              element={<PokemonDescription/>}
            >

            </Route>
          </Routes>
        </div>
        <Footer/>
      </>
    </Router>
  )
}

export default App