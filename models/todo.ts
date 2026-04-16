import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
  text: String,
  completed: {
    type: Boolean,
    default: false,
  },
});

export default mongoose.model("Todo", TodoSchema);
