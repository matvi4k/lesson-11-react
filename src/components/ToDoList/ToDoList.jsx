export const ToDoList = ({ toDoks }) => {
  return (
    <ul>
      {toDoks.map(({ id, text }) => (
        <li key={id}>
          <input type="checkbox" />
          <p>{text}</p>
          <button type="button">X</button>
        </li>
      ))}
    </ul>
  );
};
