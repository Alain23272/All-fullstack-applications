import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter , Routes , Route} from 'react-router-dom'
import Carddetails from './components/Exp2/Carddetails'
import Parent from './components/Exp3/parent.jsx'
import Child from './components/Exp3/child.jsx'
import Homepage from './home page/homepage.jsx'
import Ex5 from './components/Exp5/ex5.jsx'
import Ex6a from './components/Exp6/User.jsx'
import Ex6b from './components/Exp6/weather.jsx'
import Ex9 from './components/Exp9/page.jsx'
import Exp12 from './components/Exp12/mathcalc.jsx'


import NavReducer from './components/Exp4/reducer/NavReducer.jsx'
import Content from './components/Exp4/content'
import{createStore} from 'redux'
var store=createStore(NavReducer)
var customer=()=>createRoot(document.getElementById('root')).render(

  <StrictMode>
  <BrowserRouter>
    <Routes>
      <Route path='/' element={ <Homepage />}/>
      <Route path='/ex2' element={<Carddetails />} />
      <Route path='/ex3' element={<Parent />} />

      <Route path='/ex4' element={<Content store={store}  />} />

      <Route path='/ex5' element={<Ex5 />} />

      <Route path='/ex6a' element={<Ex6a />} />

      <Route path='/ex6b' element={<Ex6b/>} />

      <Route path='/ex9'  element={<Ex9 />} />

      <Route path='/ex12' element={<Exp12 />} />

    </Routes>
  </BrowserRouter>
</StrictMode>

)
customer()

store.subscribe(customer)
