'use client';

import { useLocale } from 'next-intl';
import messages from '@/messages/en.json';

type Messages = typeof messages;

const loadMessages = async (locale: string): Promise<Messages> => {
  try {
    const msg = await import(`@/messages/${locale}.json`);
    return msg.default;
  } catch {
    return messages;
  }
};

const getNestedValue = (obj: any, path: string): string => {
  return path.split('.').reduce((current, prop) => current?.[prop], obj) || path;
};

export function useTranslation() {
  const locale = useLocale() as 'en' | 'ha';

  const t = (key: string): string => {
    try {
      const msg = require(`@/messages/${locale}.json`).default;
      return getNestedValue(msg, key);
    } catch {
      return getNestedValue(messages, key);
    }
  };

  return t;
}
