import express from "express";
import { BookModel } from "../models/Book.model";
import {
  TGetBooksRequest,
  TGetBooksResponse,
  TGetOneBookRequest,
  TGetOneBookResponse,
  TPostBookRequest,
  TPutBookRequest,
  TPostAndPutBookResponse,
  TDeleteBookRequest,
  TDeleteBookResponse,
} from "../types/book.request.types";
import { NotFoundError } from "../middlewares/errorHandler";

const router = express.Router();

// GET /books
router.get("/", async (req: TGetBooksRequest, res: TGetBooksResponse, next) => {
  try {
    const books = await BookModel.find();
    if (books.length === 0) {
      throw new NotFoundError("Aucun livre trouvé");
    }
    res.status(200).json({ books });
  } catch (error) {
    next(error);
  }
});

// GET /books/:id
router.get(
  "/:id",
  async (req: TGetOneBookRequest, res: TGetOneBookResponse, next) => {
    const { id } = req.params;
    try {
      const book = await BookModel.findById(id);
      if (!book) {
        throw new NotFoundError("Ce livre n'existe pas");
      }
      res.status(200).json({ book });
    } catch (error) {
      next(error);
    }
  }
);

// POST /books
router.post(
  "/",
  async (req: TPostBookRequest, res: TPostAndPutBookResponse, next) => {
    try {
      const newBook = await BookModel.create(req.body);
      res.status(201).json({
        book: newBook,
        message: "Livre créé avec succès",
      });
    } catch (error) {
      next(error);
    }
  }
);

// PUT /books/:id
router.put(
  "/:id",
  async (req: TPutBookRequest, res: TPostAndPutBookResponse, next) => {
    const { id } = req.params;
    try {
      const updatedBook = await BookModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      if (!updatedBook) {
        throw new NotFoundError("Ce livre n'existe pas");
      }
      res
        .status(200)
        .json({ book: updatedBook, message: "Livre modifié avec succès" });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /books/:id
router.delete(
  "/:id",
  async (req: TDeleteBookRequest, res: TDeleteBookResponse, next) => {
    const { id } = req.params;
    try {
      const deletedBook = await BookModel.findByIdAndDelete(id);
      if (!deletedBook) {
        throw new NotFoundError("Ce livre n'existe pas");
      }
      res.status(200).json({ message: "Le livre a bien été supprimé" });
    } catch (error) {
      next(error);
    }
  }
);

// + Middleware de gestion d'erreurs

export default router;
