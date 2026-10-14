import type { RequestHandler } from 'express';
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { AdminInputError } from './admin-validation.ts';

export function createImageUploadHandler(uploadsDirectory?: string): RequestHandler {
  return (req, res) => {
    if (!uploadsDirectory) {
      res.status(503).json({ message: '이미지 저장소가 설정되지 않았습니다.' });
      return;
    }
    const { data, mime } = req.body ?? {};
    if (
      typeof data !== 'string' ||
      data.length > 5_600_000 ||
      !/^[a-zA-Z0-9+/]+={0,2}$/.test(data)
    ) {
      throw new AdminInputError('PNG, JPG, WebP 이미지를 선택하세요. 최대 4MB입니다.');
    }
    const buffer = Buffer.from(data, 'base64');
    if (buffer.length > 4 * 1024 * 1024 || buffer.length < 12) {
      throw new AdminInputError('이미지는 최대 4MB까지 업로드할 수 있습니다.');
    }
    const png = buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const jpeg = buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255;
    const webp =
      buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP';
    let extension: string | null = null;
    if (png && mime === 'image/png') {
      extension = 'png';
    } else if (jpeg && mime === 'image/jpeg') {
      extension = 'jpg';
    } else if (webp && mime === 'image/webp') {
      extension = 'webp';
    }
    if (!extension) {
      throw new AdminInputError('PNG, JPG, WebP 이미지 파일만 업로드할 수 있습니다.');
    }
    mkdirSync(uploadsDirectory, { recursive: true });
    const filename = randomUUID() + '.' + extension;
    writeFileSync(join(uploadsDirectory, filename), buffer, { flag: 'wx' });
    res.status(201).json({ url: '/uploads/' + filename });
  };
}
