import { useState } from 'react';
import { adminApi } from './api';

function readImageData(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function useImageUpload(
  onUploaded: (url: string) => void,
  onError: (error: unknown) => void,
) {
  const [uploading, setUploading] = useState(false);

  async function upload(file?: File) {
    if (!file) {
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      onError(new Error('이미지는 최대 4MB까지 업로드할 수 있습니다.'));
      return;
    }
    setUploading(true);
    try {
      const data = await readImageData(file);
      const result = await adminApi.upload(data, file.type);
      onUploaded(result.url);
    } catch (error) {
      onError(error);
    } finally {
      setUploading(false);
    }
  }

  return { uploading, upload };
}
