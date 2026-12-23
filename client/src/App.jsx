import { useState } from 'react'
import { scan, deleteSenders } from './api'
import Connect from './Connect.jsx';
import Scanning from './Scanning.jsx';
import Results from './Results.jsx';
import './App.css'

function App() {
  const [emailInp, setEmailInp] = useState('');
  const [passInp, setPassInp] = useState('');
  const [results, setResults] = useState();
  const [selectedAddress, setSelectedAddress] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault()

    const userDetails  = {
      email: emailInp,
      password: passInp
    }

    try{
      const resJson = await scan(userDetails);
      //alert(resJson.message)
      setResults(resJson)
    }catch(e){
      console.log(e.message);
    }
  }

  const handleDelete = async () => {
    const userDetails = {
      email: emailInp,
      password: passInp,
      addresses: selectedAddress
    }

    try{
      const resJson = await deleteSenders(userDetails);
      alert(resJson.message);
    }catch(e){
      console.log(e.message)
    }
  }

  const handleSelectingCheck = (address) => {
    setSelectedAddress((prev) => {
      if(prev.includes(address)){
        return prev.filter(p => p !== address);
      }else{
        return [...prev, address];
      }
    })
  }

  return (
    <div>
      <Connect email={emailInp} pass={passInp} setEmail={setEmailInp} setPass={setPassInp} handleSubmit={handleSubmit} />
      <Scanning />
      <Results results={results} handleCheck={handleSelectingCheck} selectedAddress={selectedAddress} handleDelete={handleDelete}/>
    </div>
  )
}

export default App
