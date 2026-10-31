import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");

  // 这里要对应你 C# 后端的端口号
  const API_URL = "http://localhost:5028/api/todos";

  // 获取列表
  const fetchTodos = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error("获取数据失败，检查后端是否启动了", error);
    }
  };

  // 页面加载时获取数据
  // 页面加载时获取数据
  useEffect(() => {
    // 1. 在 effect 内部定义并立即执行一个异步函数
    const loadData = async () => {
      try {
        const res = await fetch("http://localhost:5028/api/todos");
        const data = await res.json();
        // 2. setState 发生在 await 之后的“微任务”中，
        //    不再被视为 effect 的同步调用，从而避免规则报错
        setTodos(data);
      } catch (error) {
        console.error("获取数据失败，检查后端是否启动了", error);
      }
    };

    loadData(); // 立即调用它
  }, []); // 空依赖数组，确保只在组件挂载时执行一次

  // 添加新任务
  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: newTask }),
    });

    setNewTask("");
    fetchTodos();
  };

  // 切换完成状态
  const toggleTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "PUT" });
    fetchTodos();
  };

  // 删除任务
  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  return (
    <div
      style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "500px" }}
    >
      <h1>待办清单 (React + C#)</h1>

      <form onSubmit={addTodo} style={{ marginBottom: "20px" }}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="输入新任务..."
          style={{ padding: "8px", width: "70%" }}
        />
        <button
          type="submit"
          style={{ padding: "8px 16px", marginLeft: "10px" }}
        >
          添加
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              margin: "10px 0",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "#f0f0f0",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            <input
              type="checkbox"
              checked={todo.isDone}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                flex: 1,
                textDecoration: todo.isDone ? "line-through" : "none",
                color: todo.isDone ? "#888" : "#000",
              }}
            >
              {todo.task}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ color: "red", cursor: "pointer" }}
            >
              删除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
