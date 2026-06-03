import { Component } from "react";

class ToDoEditor extends Component {
  state = {
    message: "",
  };

  handleChange = (event) => {
    this.setState({
      message: event.currentTarget.value,
    });
  };

  handleSubmit = (event) => {
    event.preventDefault()

    this.props.onSubmit(this.state.message)
    
    this.setState({ message: ""})
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <textarea
          name="message"
          id="message"
          onChange={this.handleChange}
          value={this.state.message}
        ></textarea>
        <button type="submit">Додати</button>
      </form>
    );
  }
}

export default ToDoEditor;