import { Request, Response, NextFunction } from "express";

// Catches routes that don't exist at all — e.g. GET /api/random
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: "Not Found",
    message: `Route ${req.method} ${req.originalUrl} does not exist`,
  });
}

// Catches things like malformed JSON in the request body (express.json() throws)
// and any other uncaught error. Must have 4 params so Express recognizes it
// as an error handler.
export function globalErrorHandler(
  err: any,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void {
  if (err.type === "entity.parse.failed") {
    // 400 — client sent broken JSON, this is their fault, not the server's
    res.status(400).json({ error: "Bad Request", message: "Malformed JSON in request body" });
    return;
  }

  console.error(err);
  // 500 — something went wrong on our side that we didn't specifically handle
  res.status(500).json({ error: "Internal Server Error", message: "Something went wrong" });
}
