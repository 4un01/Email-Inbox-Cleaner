import { useState } from 'react'
import './App.css'

function App() {
  const [emailInp, setEmailInp] = useState('');
  const [passInp, setPassInp] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault()

    const userDetails  = {
      email: emailInp,
      password: passInp
    }

    try{
      const response = await fetch('/api/auth/connect', {
        method: 'POST',
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify(userDetails)
      })
      if(!response.ok){
        const resErrJson = await response.json();
        throw resErrJson;
      }
      const resJson = await response.json()
      alert(resJson.message)
    }catch(e){
      console.log(e.message);
    }
  }

  return (
    <div>
      <h1>Inbox cleaner</h1>
      <h3>To clean your inbox please provide you email and app password. To get your app password follow the instructions below: </h3>
      <ul>
        <li>Turn on 2 step verification</li>
        <li>Go to myaccount.google.com/apppasswords</li>
        <li>Enter the name of the app you're creating the app password for and click on "Create". The name is just a label for you, e.g. "Inbox Cleaner"</li>
        <li>Copy the 16-character password straight away. In case you've accidentally closed the window too early, you have to go back to step 1 and create another Gmail app password</li>
      </ul>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input type="email" required onChange={({target}) => setEmailInp(target.value)} value={emailInp}/>
        <br />
        <label>App password</label>
        <input type="password" required onChange={({target}) => setPassInp(target.value)} value={passInp}/>
        <br />
        <button>Submit</button>
      </form>
      <h3>{emailInp}</h3>
      <h3>{passInp}</h3>
    </div>
  )
}

export default App
