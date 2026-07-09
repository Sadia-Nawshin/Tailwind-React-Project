import './App.css'
import {Suspense} from 'react'
import DaisyNav from './component/daisyNav/daisyNav.jsx'
import NavBar from './component/NavBar/NavBar.jsx'
import PricingOption from './component/pricingOptions/pricingOptions.jsx'
import ResultsChart from './component/ResultsChart/resultsChart.jsx'
import axios from 'axios'
import MarksData from './component/marksData/marksData.jsx'


function App() {
  const pricingPromise = fetch('pricingData.json').then(res => res.json());
  const marksPromise = axios('marksData.json');


  return (
    <>
    <header>
      <NavBar></NavBar>
      <DaisyNav></DaisyNav>
    </header>
    
    <main>
      <Suspense fallback="Loading...">
        <PricingOption pricingPromise={pricingPromise}></PricingOption>
      </Suspense>

      <Suspense fallback="Loading...">
        <MarksData marksPromise={marksPromise}></MarksData>
      </Suspense>

      <ResultsChart></ResultsChart>
      
    </main>


      
    </>
  )
}

export default App
