import {Route, BrowserRouter as Router, Routes} from "react-router-dom"

import './App.css'

import HomePage from './Pages/Home/home'
import PokemonDescription from "./Pages/pokemonDetails/pokemonDescription"
import SurprisePage from './Pages/SurprisePage/SurprisePage'
import BattlePage from "./Pages/BattlePage/BattlePage"


function App() {

  return (
    <Router>
      <>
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
          <Route
            path="/surprise"
            element={<SurprisePage/>}
          >

          </Route>
          <Route
            path="/battle"
            element={<BattlePage/>}
          >
            
          </Route>
        </Routes>
      </>
    </Router>
  )
}

export default App