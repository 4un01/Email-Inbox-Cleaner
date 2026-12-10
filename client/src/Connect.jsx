import styles from './Connect.module.css'

export default function Connect({email, pass, setEmail, setPass, handleSubmit}){
    return(
    <form onSubmit={handleSubmit} className={styles.container}>
        <label>Email</label>
        <input type="email" required onChange={({target}) => setEmail(target.value)} value={email} className={styles.input} placeholder="test@test.com"/>
        <br />
        <label>App password</label>
        <input type="password" required onChange={({target}) => setPass(target.value)} value={pass} className={styles.input}/>
        <br />
        <div className={styles.btnContainer}>
            <button className={styles.btn}>Submit</button>
        </div>
    </form>
    );
}