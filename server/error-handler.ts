import type { ErrorRequestHandler } from 'express';
import { AdminInputError } from './admin-validation.ts';

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof AdminInputError) {
    res.status(400).json({ message: error.message });
    return;
  }
  if (error.type === 'entity.too.large') {
    res.status(413).json({ message: '파일 또는 입력 내용이 너무 큽니다.' });
    return;
  }
  if (error.type === 'entity.parse.failed') {
    res.status(400).json({ message: '입력 형식을 확인하세요.' });
    return;
  }
  if (error.code === 'ERR_SQLITE_ERROR' && [1555, 2067].includes(error.errcode)) {
    res.status(409).json({ message: '같은 주소 또는 ID의 항목이 이미 있습니다.' });
    return;
  }
  console.error(error);
  res.status(500).json({ message: '서버에서 요청을 처리하지 못했습니다.' });
};
