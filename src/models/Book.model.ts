import { Schema, model } from "mongoose";
import { TBook } from "../types/book.types";

const bookSchema = new Schema<TBook>({
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number, required: true },
  pages: Number,
});

export const BookModel = model<TBook>("Book", bookSchema);
