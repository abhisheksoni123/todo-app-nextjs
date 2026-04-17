import mongoose, { model, models } from "mongoose";

const TodoSchema = new mongoose.Schema({
  text: String,
  completed: {
    type: Boolean,
    default: false,
  },
});

const Todo = mongoose.models.Todo || mongoose.model("Todo", TodoSchema);
export default Todo;
