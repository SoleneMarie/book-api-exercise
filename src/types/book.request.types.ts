import { TBook } from "./book.types";
import { Types } from "mongoose";
import { Request } from "express";

type TBookData = TBook & {
  _id: Types.ObjectId;
  __v?: number;
};

type TMessageResponse = {
  message: string;
};

export type TGetBooksRequest = Request<unknown, unknown, unknown, unknown>;

export type TGetOneBookRequest = Request<
  { id: string },
  unknown,
  unknown,
  unknown
>;

export type TPostBookRequest = Request<unknown, unknown, TBook, unknown>;

export type TPutBookRequest = Request<
  { id: string },
  unknown,
  Partial<TBook>,
  unknown
>;

export type TDeleteBookRequest = Request<
  { id: string },
  unknown,
  unknown,
  unknown
>;

import { Response } from "express";

export type TGetBooksResponse = Response<{ books: TBookData[] }>;

export type TGetOneBookResponse = Response<{ book: TBookData }>;

export type TPostAndPutBookResponse = Response<
  {
    book: TBookData;
  } & TMessageResponse
>;

export type TDeleteBookResponse = Response<TMessageResponse>;
