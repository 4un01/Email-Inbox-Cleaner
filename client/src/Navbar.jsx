import styles from './Navbar.module.css';

export default function Navbar(){
    return(
        <div className={styles.nav}>
            <div className={styles.left}>
                <img src="../public/emailFavicon.svg" alt="Logo" className={styles.logo}/>
                <h3 className={styles.brandName}>Inbox Cleaner</h3>
            </div>

            <button className={styles.btn}>Connect your inbox</button>
        </div>
    );
}