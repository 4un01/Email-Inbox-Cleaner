import styles from './Results.module.css';

export default function Results({results, handleCheck, selectedAddress, handleDelete}){

    return(
        <div className={styles.root}>
            <div className={styles.content}>
                <h1 className={styles.title}>Choose What To Delete</h1>
                <h3 className={styles.body}>Select the emails you want to move to the bin, any email that has been starred from the same email you select will not be included</h3>
            </div>
            <div className={styles.container}>
                {results && results.map(r => (
                    <div key={r[0]} className={styles.email}>
                    <input type="checkbox" onChange={() => handleCheck(r[0])} checked={selectedAddress.includes(r[0])} className={styles.checkbox}/>
                    <h3>
                        {!r[1].name ? `${r[0]} has sent you ${r[1].count} emails` : `${r[1].name} has sent you ${r[1].count} emails from ${r[0]}`}
                    </h3>
                    </div>
                ))}
                {results && <div className={styles.btnContainer}><button onClick={handleDelete} className={styles.btn}>Delete</button></div>}
        </div>
      </div>
    );
}