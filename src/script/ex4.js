let lastId = 0;

export let Tab = [
  { id: ++lastId, nom: "rayssen" },
  { id: ++lastId, nom: "salem" }
];

export function addUser(nom) {
  Tab.push({ id: ++lastId, nom });
}
