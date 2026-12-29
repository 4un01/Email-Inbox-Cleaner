import styles from './Scanning.module.css';

export default function Scanning(){
    return(
        <div className={styles.container}>
            <h1 className={styles.h1}>Scanning your inbox...</h1>
            <div className={styles.loading}></div>
        </div>
    );
}