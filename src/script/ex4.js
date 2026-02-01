let lastId = 0;

export let Tab = [
  { id: ++lastId, nom: "Ali" },
  { id: ++lastId, nom: "Sara" }
];

export function addUser(nom) {
  Tab.push({ id: ++lastId, nom });
}
