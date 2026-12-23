import { useState } from 'react'
import { scan, deleteSenders } from './api'
import Connect from './Connect.jsx';
import Scanning from './Scanning.jsx';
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

      {results && results.map(r => (
        <div>
          <input type="checkbox" onChange={() => handleSelectingCheck(r[0])}/>
          <h3>
            {!r[1].name ? `${r[0]} has sent you ${r[1].count} emails` : `${r[1].name} has sent you ${r[1].count} emails from ${r[0]}`}
          </h3>
        </div>
      ))}
      <h2>{selectedAddress}</h2>
      <button onClick={handleDelete}>Delete</button>
    </div>
  )
}

export default App
