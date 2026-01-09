import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    todos: [],
    text: ""
  };

  addTodo = () => {
    if (!this.state.text.trim()) return;

    this.setState({
      todos: [...this.state.todos, this.state.text],
      text: ""
    });
  };

  render() {
    const { todos, text } = this.state;

    return (
      <div className="todo-container">
        <h2>Todo (Class)</h2>

        <div className="input-group">
          <input
            value={text}
            onChange={(e) => this.setState({ text: e.target.value })}
            placeholder="Enter a task..."
          />
          <button onClick={this.addTodo}>Add</button>
        </div>

        <ul className="todo-list">
          {todos.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default App;
