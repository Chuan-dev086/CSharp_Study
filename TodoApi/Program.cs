var builder = WebApplication.CreateBuilder(args);

// 1. 配置 CORS（允许任何前端跨域访问，专门为了开发方便）
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var app = builder.Build();

// 启用 CORS 中间件（必须在路由映射之前）
app.UseCors();

var todos = new List<Todo>
{
    new Todo(1, "Learn C#", true),
    new Todo(2, "Build TODO App", false)
};

// GET：获取列表
app.MapGet("/api/todos", () => todos);

// POST：新增
app.MapPost("/api/todos", (TodoRequest request) =>
{
    var newId = todos.Count > 0 ? todos.Max(t => t.Id) + 1 : 1;
    var newTodo = new Todo(newId, request.Task, false);
    todos.Add(newTodo);
    return newTodo;
});

// PUT：更新状态（例如切换是否完成）
// 注意这里的 {id:int}，它相当于 Express 里的 req.params.id，并自动转换成 int 类型
app.MapPut("/api/todos/{id:int}", (int id) =>
{
    // 相当于 JS 的 todos.find(...)
    var todo = todos.FirstOrDefault(t => t.Id == id);
    if (todo == null) return Results.NotFound();

    // 因为是 record 类型，不能直接改 todo.IsDone = true
    // 需要用 with 语法生成一个新对象，然后替换掉旧的
    var updatedTodo = todo with { IsDone = !todo.IsDone };
    var index = todos.IndexOf(todo);
    todos[index] = updatedTodo;

    return Results.Ok(updatedTodo);
});

// DELETE：删除
app.MapDelete("/api/todos/{id:int}", (int id) =>
{
    var todo = todos.FirstOrDefault(t => t.Id == id);
    if (todo == null) return Results.NotFound();

    todos.Remove(todo);
    return Results.NoContent();
});

app.Run();

public record Todo(int Id, string Task, bool IsDone);
public record TodoRequest(string Task);