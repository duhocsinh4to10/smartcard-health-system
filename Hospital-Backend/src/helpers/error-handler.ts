// write a single class for 404 and 500 error
import { Request, Response, NextFunction } from "express";

class ErrorHandler {
  static notFound(req: Request, res: Response, next: NextFunction) {
    res.status(404).json({ message: "Không tìm thấy dữ liệu." });
  }

  static serverError(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    const code = (error as Error & { code?: string }).code;
    if (code === 'P2002') { res.status(409).json({ message: 'Thông tin đã tồn tại.' }); return; }
    res.status(500).json({ message: 'Không thể hoàn tất yêu cầu.' });
  }
}

export default ErrorHandler;
