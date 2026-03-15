import { Suspense } from 'react';
import './App.css'
import Country from './assets/component/country'

const contryInfo=async()=>{
  const res= await fetch('https://openapi.programming-hero.com/api/all');
  return res.json();
}
function App() {
const contrys = contryInfo();
  return (
    <>
     
      <h1>Conutrys :</h1>

    <Suspense fallback={<p>Loding....</p>}>
      <Country contrys={contrys}></Country>
    </Suspense>
    </>
  )
}

export default App
