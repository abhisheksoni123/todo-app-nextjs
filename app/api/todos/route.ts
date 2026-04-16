import { connectDB } from "../../../lib/mongodb";
import Todo from "@/models/todo";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectDB();

    const todo = await Todo.create({
      text: body.text,
    });
    return Response.json({ success: true, data: todo });
  } catch (error) {
    return Response.json({ success: false, error });
  }
}

export async function GET(req: Request) {
  try {
    await connectDB();
    const todos = await Todo.find();
    return Response.json({
      success: true,
      data: todos,
    });
  } catch (error) {
    return Response.json({ success: false, error });
  }
}
