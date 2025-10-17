//import { useState } from 'react'
import './App.css'
import Form from './components/Form'
import MessageList from './components/MessageList'

function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <div className='app'>
        <div className='container'>
          <div className='shape-1'></div>
          <div className='shape-2'></div>
          <Form />
        </div>
        <MessageList />
      </div>
    </>
  )
}

export default App
