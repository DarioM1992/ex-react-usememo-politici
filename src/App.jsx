import { useState, useEffect } from 'react'


export function App() {

const [politicians,setPoliticians] = useState ([]);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState(null);


const API_URL ='http://localhost:3333/politicians';

useEffect(() => {
  fetch(`${API_URL}`)
  .then((res) => {
    if(!res.ok) {
      throw new Error('Errore nel caricamento dei politici');
    }
    return res.json();
  })
  .then ((data) => {setPoliticians(data); 
  })
  .catch((err) => {setError(err.message);
  })
  .finally(() => {
        setIsLoading(false);
      });
  }, []);

console.log(politicians)




  return (
    <>
    <h1>POLITICIANS</h1>
    {politicians.map ((politician) => (
      <div className='p-card' key={politician.id}>
        <h2>Name:{politicians.name}</h2>
        <img src={politician.image} alt={politician.image} />
        <h3>Position:{politician.position}</h3>
        <p>Biography:{politician.biography}</p>
      </div>
    
    ))}
   
    </>
    
  );
}