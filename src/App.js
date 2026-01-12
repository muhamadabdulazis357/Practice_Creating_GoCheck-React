import { useState } from "react";
import Logo from "./components/Logo";
import Form from "./components/Form";
import CheckList from "./components/CheckList";
import Stats from "./components/Stats";

// const listItems = [
//   { id: 1, title: "Eat", done: false },
//   { id: 2, title: "Drink", done: true },
//   { id: 3, title: "Sleep", done: false },
// ];

function App() {
  const [listItems, setListItems] = useState([]);

  function handleAddItem(item) {
    setListItems((listItems) => [...listItems, item]);
  }

  function handleDeleteItem(id) {
    setListItems((listItems) => listItems.filter((item) => item.id !== id));
  }

  function handleToggleItem(id) {
    setListItems((listItems) => {
      return listItems.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            done: !item.done,
          };
        }
        return item;
      });
    });
  }

  function handleClearItems() {
    const confirm = window.confirm("Are you sure you want to clear all items?");
    if (confirm) {
      setListItems([]);
    }
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItem={handleAddItem} />
      <CheckList
        items={listItems}
        onDeleteItem={handleDeleteItem}
        onToggleItem={handleToggleItem}
        onClearItems={handleClearItems}
      />
      <Stats items={listItems} />
    </div>
  );
}

// function Logo() {
//   return <span className="logo">📝 GoCheck ✅</span>;
// }

// function Form({ onAddItem }) {
//   const [title, setTitle] = useState("");

//   function handleSubmit(e) {
//     e.preventDefault();

//     if (!title) return;

//     const newItem = {
//       id: Date.now(),
//       title,
//       done: false,
//     };

//     onAddItem(newItem);
//     setTitle("");
//     console.log(e);
//   }
//   return (
//     <form className="add-form" onSubmit={handleSubmit}>
//       <h3>Anything you want to note down? 🤔</h3>
//       <input
//         type="text"
//         placeholder="Write your note here..."
//         name="note"
//         id="note"
//         value={title}
//         onChange={(e) => {
//           // console.log(e);
//           setTitle(e.target.value);
//         }}
//       />
//       <button>Add</button>
//     </form>
//   );
// }

// function CheckList({ items, onDeleteItem, onToggleItem, onClearItems }) {
//   const [sortBy, setSortBy] = useState("input");

//   function sortItems() {
//     switch (sortBy) {
//       case "title":
//         return items.slice().sort((a, b) => a.title.localeCompare(b.title));
//       case "status":
//         return items.slice().sort((a, b) => Number(a.done) - Number(b.done));
//       case "input":
//       default:
//         return items;
//     }
//   }

//   const sortedItems = sortItems();

//   return (
//     <div className="list">
//       <ul>
//         {sortedItems.map((item) => (
//           <Item
//             key={item.id}
//             item={item}
//             onDeleteItem={onDeleteItem}
//             onToggleItem={onToggleItem}
//           />
//         ))}
//       </ul>
//       <div className="actions">
//         <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
//           <option value="input">Sort by input</option>
//           <option value="title">Sort by title</option>
//           <option value="status">Sort by status</option>
//         </select>
//         <button onClick={onClearItems}>Clear All</button>
//       </div>
//     </div>
//   );
// }

// function Item({ item, onDeleteItem, onToggleItem }) {
//   return (
//     <li>
//       <input
//         type="checkbox"
//         value={item.done}
//         onChange={() => onToggleItem(item.id)}
//       />
//       <span style={{ textDecoration: item.done ? "line-through" : "" }}>
//         {item.title}
//       </span>
//       <button onClick={() => onDeleteItem(item.id)}>❌</button>
//     </li>
//   );
// }

// function Stats({ items }) {
//   if (items.length === 0) {
//     return (
//       <footer className="stats">
//         <span>🗒️ You have no notes yet. Start adding some! 🖊️</span>
//       </footer>
//     );
//   }

//   const totalItems = items.length;
//   const doneItems = items.filter((item) => item.done).length;
//   const percentage = Math.round((doneItems / totalItems) * 100);
//   return (
//     <footer className="stats">
//       <span>
//         {/* 🗒️ You have {totalItems} notes and {doneItems} are checked ({percentage}
//         %)✅ */}

//         {percentage === 100
//           ? "✅  You've done everything"
//           : `🗒️ you have ${totalItems} records and only ${doneItems} checked (${percentage}%)`}
//       </span>
//     </footer>
//   );
// }

export default App;
