import styles from './Navbar.module.css';

export default function Navbar({setPage, goToConnect}){
    return(
        <div className={styles.nav}>
            <div className={styles.left}>
                <img src="/emailFavicon.svg" alt="Logo" className={styles.logo}/>
                <h3 className={styles.brandName}>Inbox Cleaner</h3>
            </div>

            <button className={styles.btn} onClick={goToConnect}>Connect your inbox</button>
        </div>
    );
}