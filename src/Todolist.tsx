// import {FilterValuesType} from './App';

export type FilterValuesType = "all" | "active" | "completed";

type TaskType = {
  id: number
  title: string
  isDone: boolean
}

type PropsType = {
  title: string
  tasks: Array<TaskType>
  removeTask: (taskId: number) => void
  removeAllTasks: () => void
  filter: FilterValuesType
  setFilter: (value: FilterValuesType) => void

}

export const Todolist = (props: PropsType) => {
  let tasksForTodolist = props.tasks;

  if (props.filter === "active") {
    tasksForTodolist = props.tasks.filter(t => t.isDone === false);
  }
  if (props.filter === "completed") {
    tasksForTodolist = props.tasks.filter(t => t.isDone === true);
  }

  function changeFilter(value: FilterValuesType) {
    props.setFilter(value);
  }

  return <div>
    <h3>{props.title}</h3>
    <div>
      <input/>
      <button>+</button>
    </div>
    <ul>
      {
        tasksForTodolist.map(t => <li key={t.id}>
          <input type="checkbox" checked={t.isDone}/>
          <span>{t.title}</span>
          <button onClick={ () => { props.removeTask(t.id) } }>x</button>
        </li>)
      }
    </ul>
    <div>
      <button onClick={ () => { changeFilter("all") } }>
        All
      </button>
      <button onClick={ () => { changeFilter("active") } }>
        Active
      </button>
      <button onClick={ () => { changeFilter("completed") } }>
        Completed
      </button>
      <button onClick={ () => {props.removeAllTasks()}}> Delete all tasks</button>
    </div>
  </div>
}

