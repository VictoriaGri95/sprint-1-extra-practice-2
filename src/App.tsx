import {useState} from 'react';
import './App.css';
import {FilterValuesType, Todolist} from './Todolist';


export const App = ()=> {
  let [tasks, setTasks] = useState([
    {id: 1, title: "HTML&CSS", isDone: true},
    {id: 2, title: "JS", isDone: true},
    {id: 3, title: "ReactJS", isDone: false},
    {id: 4, title: "Rest API", isDone: false},
    {id: 5, title: "GraphQL", isDone: false},
  ]);

  function removeAllTasks() {
    setTasks([])
  }


  function removeTask(id: number) {
    let filteredTasks = tasks.filter(t => t.id != id);
    setTasks(filteredTasks);
  }

  let [filter, setFilter] = useState<FilterValuesType>("all");


  return (
    <div className="App">

      <Todolist title="What to learn"
                tasks={tasks}
                filter={filter}
                setFilter={setFilter}
                removeTask={removeTask}
                removeAllTasks={removeAllTasks}
      />
    </div>
  );
}
