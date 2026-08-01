const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "Charger", quantity: 1, packed: true },
];

export default function App() {
  return (
    <div className="app">
      <Logo />
      <Form />
      <PackingList />
      <Stats />
    </div>
  );
}

function Logo() {
  return <h1>Travel Pack</h1>;
}

function Form() {
  return (
    <form className="add-form">
      <h3>What do you need for you trip?</h3>
      <select></select>
      <input />
      <button>Add</button>
    </form>
  );
}

function PackingList() {
  return (
    <div className="list">
      <ul>
        {initialItems.map((item) => (
          <Items item={item} />
        ))}
      </ul>
    </div>
  );
}

function Items({ item }) {
  return (
    <li>
      <span style={item.packed ? { textDecoration: "line-through" } : { item }}>
        {item.quantity} {item.description}
      </span>
    </li>
  );
}

function Stats() {
  return (
    <footer className="stats">
      You have ❌ items on your list, and you already packed ❌ (❌%){" "}
    </footer>
  );
}
