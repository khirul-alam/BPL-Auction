
import { Suspense } from 'react'
import './App.css'
import NavBar from './Components/Navbar/NavBar'
import Players from './Components/Players/Players'
import Banner from './Components/Banner/Banner'

const fetchPlayer = fetch("/Data.json")
 .then(res => res.json())

function App() {
  

  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      <Suspense fallback ={<p>Loading data.......</p>} >
        <Players fetchPlayer={fetchPlayer}></Players>
      </Suspense>
        
    </>
  )
}

export default App
