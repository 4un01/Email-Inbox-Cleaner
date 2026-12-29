import { useState } from 'react'
import { scan, deleteSenders } from './api'
import Connect from './Connect.jsx';
import Loading from './Loading.jsx';
import Results from './Results.jsx';
import Done from './Done.jsx';
import Navbar from './Navbar.jsx';
import './App.css'

function App() {
  const [emailInp, setEmailInp] = useState('');
  const [passInp, setPassInp] = useState('');
  const [err, setErr] = useState('');
  const [results, setResults] = useState();
  const [selectedAddress, setSelectedAddress] = useState([]);
  const [doneMsg, setDoneMsg] = useState('');
  const [page, setPage] = useState('Connect');

  const handleSubmit = async (e) => {
    e.preventDefault()

    const userDetails  = {
      email: emailInp,
      password: passInp
    }

    setPage('Scanning');
    setErr('');

    try{
      const resJson = await scan(userDetails);
      setResults(resJson);
      setPage('Results');

    }catch(e){
      console.log(e.message);
      setErr(e.message);
      setPage('Connect');
    }
  }

  const handleDelete = async () => {
    const userDetails = {
      email: emailInp,
      password: passInp,
      addresses: selectedAddress
    }
    
    setPage('Deleting');

    try{
      const resJson = await deleteSenders(userDetails);
      setDoneMsg(resJson.message);
      setPage('Done');
      setSelectedAddress([]);
    }catch(e){
      console.log(e.message);
      setDoneMsg(e.message);
      setPage('Done');
      setSelectedAddress([]);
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

  const goToConnect = () => {
    setErr('');
    setPage('Connect');
  }

  return (
    <div>
      <Navbar setPage={setPage} goToConnect={goToConnect} />
      {page === 'Connect' && <Connect email={emailInp} pass={passInp} setEmail={setEmailInp} setPass={setPassInp} handleSubmit={handleSubmit} error={err} />}
      {page === 'Scanning' && <Loading message="Scanning your inbox..." />}
      {page === 'Deleting' && <Loading message="Moving emails to the Bin…" />}
      {page === 'Results' && <Results results={results} handleCheck={handleSelectingCheck} selectedAddress={selectedAddress} handleDelete={handleDelete} />}
      {page === 'Done' && <Done doneMsg={doneMsg} handleSubmit={handleSubmit}/>}
    </div>
  )
}

export default App
