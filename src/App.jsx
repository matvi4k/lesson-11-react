import { Component } from "react";
import initialToDos from "./data/toDos";
import { Container } from "./components/Container/Container";
import { ToDoList } from "./components/ToDoList/ToDoList";
import { nanoid } from "nanoid";
import ToDoEditor from "./components/ToDoEditor/ToDoEditor";
console.log(initialToDos);

class App extends Component {
  state = {
    toDos: initialToDos,
    filter: "",
  };

  addToDo(text) {
    const todo = {
      id: nanoid(),
      text,
      completed: false,
    };

    this.setState(({ toDos }) => ({
      toDos: [...toDos, todo],
    }));
  }

  deleteToDo = (id) => {
    this.setState((prevState) => ({
      toDos: prevState.toDos.filter(),
    }));
  };

  render() {
    const { toDos } = this.state;
    return (
      <Container>
        <div>
          <p>Всього задач:</p>
          <p>Виконано:</p>
        </div>
        <ToDoEditor onSubmit={this.addToDo} />
        <ToDoList toDoks={toDos} />
      </Container>
    );
  }
}

export default App;
