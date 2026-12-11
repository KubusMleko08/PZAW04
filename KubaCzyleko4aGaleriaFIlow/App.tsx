import "./App.css";

interface KartaFilmuProps {
  tytul: string;
  rok: number;
  plakat: string;
}

function KartaFilmu({ tytul, rok, plakat }: KartaFilmuProps) {
  return (
    <div className="galeriafilmow">
      <img src={plakat} alt={tytul} />
      <h2>{tytul}

      </h2>
      <p>Rok wydania: {rok}

      </p>
    </div>
  );
}

function App() {
  return (
    <div className="aplikacja">
      <h1>Moja galeria filmów</h1>
      <div className="galeria">
        <KartaFilmu
          tytul="Lalka"
          rok={2026}
          plakat="https://th.bing.com/th/id/OIF.uIAYnUUfh6GGcbGKXdgIgw?w=143&h=215&c=7&r=0&o=7&pid=1.7&rm=3"
        />
        <KartaFilmu
          tytul="Bękarty wojny"
          rok={2015}
          plakat="https://tse4.mm.bing.net/th/id/OIP.pUo-P1MfBZTqBFxoVvwaNgHaJ4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
        />
        <KartaFilmu
          tytul="Matrix"
          rok={1999}
          plakat="https://c8.alamy.com/comp/RYBGNN/joe-pantoliano-laurence-fishburne-keanu-reevescarrie-anne-moss-poster-the-matrix-1999-RYBGNN.jpg"
        />
      </div>
    </div>
  );
}
export default App;