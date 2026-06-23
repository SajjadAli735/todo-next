/**
 * Todo API Routes Handler
 * Endpoints: GET, POST, PUT, DELETE
 * Base URL: /api/todos
 */

// In-memory storage (resets on server restart)
let todos = [];
let nextId = 1;

/**
 * GET /api/todos
 * Description: Fetch all todos
 * Response: Array of todo objects
 * Status: 200
 */
export async function GET() {
  return Response.json(todos);
}

/**
 * POST /api/todos
 * Description: Create a new todo
 * Request Body: { text: string }
 * Response: New todo object with id
 * Status: 201 (Created)
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const text = body.text;

    // Validation: text is required and cannot be empty
    if (!text || !text.trim()) {
      return Response.json({ error: "Task text is required and cannot be empty" }, { status: 400 });
    }

    // Create new todo object
    const newTodo = {
      id: nextId++,
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    todos.push(newTodo);
    return Response.json(newTodo, { status: 201 });
  } catch (error) {
    return Response.json({ error: "Failed to create task" }, { status: 500 });
  }
}

/**
 * PUT /api/todos
 * Description: Update an existing todo (edit text or toggle completion)
 * Request Body: { id: number, text?: string, completed?: boolean }
 * Response: Updated todo object
 * Status: 200
 */
export async function PUT(request) {
  try {
    const body = await request.json();

    // Validation: id is required
    if (!body.id && body.id !== 0) {
      return Response.json({ error: "Todo ID is required" }, { status: 400 });
    }

    // Find todo by id
    const index = todos.findIndex((todo) => todo.id === body.id);

    if (index === -1) {
      return Response.json({ error: "Todo not found" }, { status: 404 });
    }

    // Update text if provided
    if (body.text !== undefined) {
      if (!body.text.trim()) {
        return Response.json({ error: "Task text cannot be empty" }, { status: 400 });
      }
      todos[index].text = body.text.trim();
    }

    // Update completed status if provided
    if (body.completed !== undefined) {
      todos[index].completed = body.completed;
    }

    return Response.json(todos[index]);
  } catch (error) {
    return Response.json({ error: "Failed to update task" }, { status: 500 });
  }
}

/**
 * DELETE /api/todos
 * Description: Delete a todo by ID
 * Request Body: { id: number }
 * Response: Success message
 * Status: 200
 */
export async function DELETE(request) {
  try {
    const body = await request.json();

    // Validation: id is required
    if (!body.id && body.id !== 0) {
      return Response.json({ error: "Todo ID is required" }, { status: 400 });
    }

    // Find todo by id
    const index = todos.findIndex((todo) => todo.id === body.id);

    if (index === -1) {
      return Response.json({ error: "Todo not found" }, { status: 404 });
    }

    // Delete the todo
    const deletedTodo = todos.splice(index, 1)[0];

    return Response.json({
      message: "Task deleted successfully",
      deletedTodo: deletedTodo,
    });
  } catch (error) {
    return Response.json({ error: "Failed to delete task" }, { status: 500 });
  }
}
