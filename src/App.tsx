import { useState } from "react";

function App() {
  const [todoText, setTodoText] = useState("");
  const onChangeTodoText = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTodoText(event.target.value);
  };
  const onClickAdd = () => {
    if (todoText.trim() === "") return;
  };

  return (
    <>
      <div>
        <h1>Todo</h1>
        <input type="text" value={todoText} onChange={onChangeText}/>
        <button onClick={onClickAdd}>追加</button>
        <div>
          <h2>todo</h2>
          <ul>
            <li>NewTodo 
            <button>完了</button>
            <button>削除</button>
            </li>
            <li>NewTodo2
            <button>完了</button>
            <button>削除</button>
            </li>
          </ul>
          <h2>完了したTodo</h2>
          <ul>
            <li>Todo1
            <button>削除</button>
            <button>戻す</button>
            </li>
            <li>Todo2
            <button>削除</button>
            <button>戻す</button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
