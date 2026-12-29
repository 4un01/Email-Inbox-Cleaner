import styles from './Done.module.css';

export default function Done({doneMsg, handleSubmit}){
    return(
        <div className={styles.container}>
            <h1 className={styles.h1}>Moved 120 emails to bin</h1>
            <button className={styles.btn} onClick={handleSubmit}>Scan Again</button>
        </div>
    );
};