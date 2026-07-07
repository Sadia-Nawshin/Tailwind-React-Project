import './App.css'
import {Suspense} from 'react'
import DaisyNav from './component/daisyNav/daisyNav.jsx'
import NavBar from './component/NavBar/NavBar.jsx'
import PricingOption from './component/pricingOptions/pricingOptions.jsx'


function App() {
  const pricingPromise = fetch('pricingData.json').then(res => res.json())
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
      
    </main>


      
    </>
  )
}

export default App
