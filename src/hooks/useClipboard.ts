import { useEffect, useRef, useState } from 'react';
import { copyText } from '../lib/clipboard';

export interface ClipboardNotice {
  id: number;
  message: string;
}

export function useClipboard() {
  const [notice, setNotice] = useState<ClipboardNotice | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestId = useRef(0);

  useEffect(
    () => () => {
      requestId.current += 1;
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy(value: string) {
    const id = ++requestId.current;
    let message: string;
    try {
      await copyText(value);
      message = '복사되었습니다!';
    } catch {
      message = '복사하지 못했습니다. 다시 시도해 주세요.';
    }
    if (id !== requestId.current) return;
    if (timer.current) clearTimeout(timer.current);
    setNotice({ id, message });
    timer.current = setTimeout(() => setNotice(null), 2000);
  }

  return { copy, notice };
}
