import styles from './Loading.module.css';

export default function Scanning({message}){
    return(
        <div className={styles.container}>
            <h1 className={styles.h1}>{message}</h1>
            <div className={styles.loading}></div>
        </div>
    );
}