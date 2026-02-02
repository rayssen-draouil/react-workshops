import { findLongestWord } from "./script/ex1";
import { countOccurrences } from "./script/ex2";
import { totalNotes } from "./script/ex3";
import { Tab, addUser } from "./script/ex4";
import { Search } from "./script/fct";
import CompFunc from "./Components/CompFunc";
import CompClass from "./Components/CompClass";
import CompBoutton from "./Components/CompBoutton";
import ColorBox from "./Components/ColorBox";
import NotesManager from "./Components/NotesManager";
import Test from "./Components/test";

function App() {
  // Exo 1
  const longest = findLongestWord(["chat", "elephant", "lion"]);

  // Exo 2
  const occ = countOccurrences([
    ["a", "b"],
    ["a", "c"],
    ["b", "a"],
  ]);

  // Exo 3
  const total = totalNotes([30, 60, 45, 80]);

  // Exo 4 + 5
  addUser("Omar");
  const found = Search(Tab, 2);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
     

      <h1>Tests ES6 avec React</h1>

      <hr />
        <CompFunc />
        <CompClass />
        <CompBoutton />
        <Test />

      <hr />
      <h2>Exercice 3 — Changement de couleur dynamique</h2>
      <div>
        <ColorBox initialColor="#ff5a3c" colorOptions={["#ff5a3c","#33ff57","#57c7ff","#ffd733"]} />
      </div>

      <hr />
      <h2>Exercice 4 — Gestionnaire de notes</h2>
      <NotesManager initialNotes={[12, 15.5, 18]} />
      <hr />

      <h2>Exercice 1 — Mot le plus long</h2>
      <p>Mot : {longest.mot}</p>
      <p>Longueur : {longest.longueur}</p>

      <hr />

      <h2>Exercice 2 — Occurrences</h2>
      <p>{JSON.stringify(occ)}</p>

      <hr />

      <h2>Exercice 3 — Total Notes</h2>
      <p>{total}</p>

      <hr />

      <h2>Exercice 4 & 5 — Search par ID</h2>
      <p>{found ? found.nom : "Non trouvé"}</p>

      <hr />

      <h2>Tableau Tab</h2>
      <p>{JSON.stringify(Tab)}</p>
    </div>
  );
}

export default App;
