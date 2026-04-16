import { connectDB } from "@/lib/mongodb";
import Todo from "@/models/todo";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const body = await req.json();

    const { id } = await context.params;

    await connectDB();

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { $set: { completed: body.completed } },
      { returnDocument: "after" },
    );

    console.log("UPDATED:", updatedTodo);

    return Response.json({ success: true, data: updatedTodo });
  } catch (error) {
    console.log("ERROR:", error);
    return Response.json({ success: false });
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    await connectDB();

    await Todo.findByIdAndDelete(id);
    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ success: false, error });
  }
}
