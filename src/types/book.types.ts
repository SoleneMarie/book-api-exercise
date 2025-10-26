import { HydratedDocument } from "mongoose";

export type TBook = {
  title: string;
  author: string;
  year: number;
  pages?: number;
};

export type TBookDocument = HydratedDocument<TBook>;
