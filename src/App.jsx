import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { AddCustomer } from './AddCustomer'
import { Provider } from 'react-redux'
import { Store } from './Store'
import { ViewCustomer } from './ViewCustomer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Welcome to Vite React Application</h1>
    <Provider store={Store}>
    <AddCustomer/>
    <ViewCustomer/>
    </Provider>
    </>
  )
}

export default App
