import styles from './Connect.module.css'

export default function Connect({email, pass, setEmail, setPass, handleSubmit, error}){
    return(
    <div className={styles.container}>
        <h1 className={styles.h1}>Connect Your Account</h1>

        <form onSubmit={handleSubmit} className={styles.formContainer}>
            <h3 className={styles.h3}>Connect your Gmail with an app password</h3>

            <label>Email</label>
            <input type="email" required onChange={({target}) => setEmail(target.value)} value={email} className={styles.input} placeholder="test@test.com"/>
            <br />
            <label>App password</label>
            <input type="password" required onChange={({target}) => setPass(target.value)} value={pass} className={styles.input}/>
            <br />
            <div className={styles.btnContainer}>
                <button className={styles.btn}>Submit</button>
            </div>
            {error && <p className={styles.error}>{error}</p>}

            <hr className={styles.hr}/>
            <h3 className={styles.appPassH3}>How to get an app password</h3>
            <ul className={styles.appPassContainer}>
                <li>Turn on 2 step verification</li>
                <li>Go to <a href="http://myaccount.google.com/apppasswords" className={styles.appPassLink}>myaccount.google.com/apppasswords</a></li>
                <li>Enter the name of the app you're creating the app password for and click on "Create". The name is just a label for you, e.g. "Inbox Cleaner"</li>
                <li>Copy the 16-character password straight away. In case you've accidentally closed the window too early, you have to go back to step 1 and create another Gmail app password</li>
            </ul>
        </form>
    </div>
    );
}