import { useState, useEffect , useMemo , memo} from 'react';
import './App.css'


export function App() {

const [politicians,setPoliticians] = useState ([]);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState(null);
const [search, setSearch] = useState("");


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

const filteredPoliticians = useMemo(() => {
  return politicians.filter((politician) => {
    const searchText = search.toLowerCase();

    return (
      politician.name.toLowerCase().includes(searchText) ||
      politician.biography.toLowerCase().includes(searchText)
    );
  });
}, [politicians, search]);


  return (
    <>
    <input
      type="text"
      placeholder="Cerca un politico..."
      value={search}
      onChange={(e) => setSearch(e.target.value)} 
    />
    <h1>POLITICIANS</h1>
   <div className="politicians-container">
    {filteredPoliticians.map((politician) => (
    <div className="politician-card" key={politician.id}>

      <div className="politician-left">
        <h2>{politician.name}</h2>
        <img src={politician.image} alt={politician.name} />
      </div>

      <div className="politician-right">
        <h3>{politician.position}</h3>
        <p>{politician.biography}</p>
      </div>

    </div>
  ))}
    </div>
   
    </>
    
  );
}