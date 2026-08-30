/**
 * Persian number and text utilities
 */

const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: number | string): string {
  if (input === null || input === undefined) return '';
  const str = input.toString();
  return str.replace(/\d/g, (d) => persianDigits[parseInt(d, 10)]);
}

export function formatPrice(amount: number): string {
  // Format with thousand separators then convert to Persian
  const formatted = amount.toLocaleString('en-US');
  return `${toPersianDigits(formatted)} تومان`;
}

export const formatToman = formatPrice;

export const TELEGRAM_BOT_URL = 'https://t.me/chadorahmadibot';
export const TELEGRAM_BOT_ID = '@chadorahmadibot';
export const PHONE_NUMBER = '۰۹۳۰۹۳۵۷۸۳۹';
export const PHONE_RAW = '09309357839';
export const EMAIL_ADDRESS = 'amirmohammadahmadi722@gmail.com';

/**
 * Generate telegram link with deep link text or fallback
 */
export function getTelegramOrderUrl(productName?: string, model?: string, size?: string): string {
  if (!productName) {
    return TELEGRAM_BOT_URL;
  }
  // Safe deep link with start parameter or url
  let text = `سلام، قصد ثبت سفارش چادر «${productName}» را دارم.`;
  if (model) text += ` مدل: ${model}`;
  if (size) text += ` - سایز: ${toPersianDigits(size)}`;
  
  const encodedText = encodeURIComponent(text);
  return `${TELEGRAM_BOT_URL}?text=${encodedText}`;
}
