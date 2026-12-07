import { useState, useEffect , useMemo , memo} from 'react';
import './App.css'

const PoliticianCard = memo(({name, image, position, biography}) => {
  console.log("PoliticianCard")
  return(
      <div className="politician-card">

      <div className="politician-left">
        <h2>{name}</h2>
        <img src={image} alt={name} />
      </div>

      <div className="politician-right">
        <p>{position}</p>
        <p>{biography}</p>
      </div>

    </div>
  )
});

export function App() {

const [politicians,setPoliticians] = useState ([]);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState(null);
const [search, setSearch] = useState("");
const [selectedPosition,setSelectedPosition] = useState("");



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

const positions = useMemo(() => {
  const uniquePositions = [];
  politicians.forEach( p => {
    if(!uniquePositions.includes(p.position)){
      uniquePositions.push(p.position);
    }
  });
  return uniquePositions;
},[politicians]);


const filteredPoliticians = useMemo(() => {
  return politicians.filter((politician) => {
    const searchText = search.toLowerCase();

    const isSearchValid = 
      politician.name.toLowerCase().includes(searchText) ||
      politician.biography.toLowerCase().includes(searchText);

    const isPositionValid = 
    selectedPosition === '' ||
    selectedPosition === politician.position;

    return isPositionValid && isSearchValid;
  });
}, [politicians, search, selectedPosition]);


  return (
    <>
    <input
      type="text"
      placeholder="Cerca un politico..."
      value={search}
      onChange={(e) => setSearch(e.target.value)} 
    />
    <select value={selectedPosition} onChange={e => setSelectedPosition(e.target.value)}>
      {positions.map((position, i) => (
        <option key={i} value={position}>{position}</option>
      ))}
    </select>
    <h1>POLITICIANS</h1>
   <div className="politicians-container">
    {filteredPoliticians.map((politician) => (
      <PoliticianCard key={politician.id} {...politician} />
  ))}
    </div>
   
    </>
    
  );
}