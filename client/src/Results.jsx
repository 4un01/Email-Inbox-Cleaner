import styles from './Results.module.css';

export default function Results({results, handleCheck, selectedAddress, handleDelete}){

    return(
        <div>
            {results && results.map(r => (
                <div key={r[0]}>
                <input type="checkbox" onChange={() => handleCheck(r[0])} checked={selectedAddress.includes(r[0])} />
                <h3>
                    {!r[1].name ? `${r[0]} has sent you ${r[1].count} emails` : `${r[1].name} has sent you ${r[1].count} emails from ${r[0]}`}
                </h3>
                </div>
            ))}
            <h2>{selectedAddress}</h2>
            {results && <button onClick={handleDelete}>Delete</button>}
      </div>
    );
}