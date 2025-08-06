// This is just a simple TODO app concept using ReactJS during the learning process.


import { useRef, useState } from "react";
//import { useNavigate } from "react-router"
//import log from "./log"
import "./App.css";

function formatDate(date) { // Function to print/display Day on the screen
  return new Intl.DateTimeFormat( // For updating date every day changes (e.g.Wednessday ---> Thursday)
    'en-us', // Language
    { weekday: 'long' }, // Formate date to week days 
  ).format(date);
}


function App() {
  const [todos, setTodos] = useState([]); // Initialize todos as an empty array, using of for adding new items inside the array.

  const inputRef = useRef(); // useRef to access the input field directly.

  const handleAddTodo = () => { // The function to handle adding a new to-do item.
    const text = inputRef.current.value; // Get the value from the input as in HTML.
    const newItem = { completed: false, text }; // Creating new object with completed status & text
    setTodos([...todos, newItem]); // Update the todos state by spreading the existing todos and adding the new item.
    inputRef.current.value = ""; // Clear/Empty the input field after itmed been added.
    inputRef.current.focus(); // Focus back on the input field for better user experience.  
    if (text === ""){ // Checking if user pressed the button without entering any value.
      alert('ولا ههزر معايا ولا ايه!؟'); // Alerting the user that he was entered an invalid input (Empty input).
      inputRef.current.focus(); // Focusing back on the input field to insert their input again.
      delete newItem.text; // Deleting the text property fromm the list.

      setTodos(todos);
      return; // Quitting/Exiting the function process
    }
    
  };

  const handleItemDone = (index) => { // Handling the completion statud of a todo item.
    const newTodos = [...todos]; // To copying the current array of todos.
    newTodos[index].completed = !newTodos[index].completed; // To check the current status of the item and toggle it if it completed or vice-verca. 
    setTodos(newTodos); 
  };

  const handleDeleteItem = (index) => { // Handling the deletion of a todo item.
    const newTodos = [...todos]; // Copying the current array of todos.
    newTodos.splice(index, 1) // Using splice to remove the item at the specified index.
    setTodos(newTodos) // Update the todos state with the new array after deletion.
  }
  

  return ( // Putting everything inside the to-do list container.
  //  todos map is the main part of the todo app.
  // classNames are used for styling and conditioning, using of buttons for submit, entering, and deleting items.
  // indexs for mapping the items.
    <div className="App">
      <h1>Simple TODO.org</h1>
      <h2 className="">{formatDate(formatDate.today)}, To Do List</h2>
      <div className="to-do-container"> 
        <ul>
          {todos.map(({ text, completed }, index) => {
            return (
              <div className="item">
                <li
                  className={completed ? "done" : ""}
                  key={index}
                  onClick={() => handleItemDone(index)}
                >
                  {text}
                </li>
                <span onClick={() => handleDeleteItem(index)} className="trash">❌</span> {/* Trash icon, deleting the note */}
              </div>
            );
          })}
        </ul>
        <input className="input-field" ref={inputRef} placeholder="...حط ياعم وخلصني بقى قال يعني هتتنفذ" />
        <button className="add-button" onClick={handleAddTodo}>+</button> 
      </div>
    </div>
  );
}

export default App; // Exporting the App component to be used in other parts of the application.