export interface SizeGuideRow {
  size: string;
  bustIn: string;
  underBustIn: string;
  shoulderIn: string;
  sleeveIn: string;
}

export const BLOUSE_SIZE_GUIDE: SizeGuideRow[] = [
  { size: '32 (XS)', bustIn: '32"', underBustIn: '27"', shoulderIn: '13.5"', sleeveIn: '9.5"' },
  { size: '34 (S)', bustIn: '34"', underBustIn: '29"', shoulderIn: '14.0"', sleeveIn: '10.0"' },
  { size: '36 (M)', bustIn: '36"', underBustIn: '31"', shoulderIn: '14.5"', sleeveIn: '10.5"' },
  { size: '38 (L)', bustIn: '38"', underBustIn: '33"', shoulderIn: '15.0"', sleeveIn: '11.0"' },
  { size: '40 (XL)', bustIn: '40"', underBustIn: '35"', shoulderIn: '15.5"', sleeveIn: '11.5"' },
  { size: '42 (XXL)', bustIn: '42"', underBustIn: '37"', shoulderIn: '16.0"', sleeveIn: '12.0"' },
];

export interface PincodeEstimate {
  pincode: string;
  etaText: string;
  codNote: string;
  exchangeNote: string;
}

export function checkIndianPincode(raw: string): PincodeEstimate | { error: string } {
  const cleaned = raw.trim();
  if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
    return { error: 'Enter a valid 6-digit Indian pincode.' };
  }

  // South India (600xxx - 643xxx, 500xxx - 599xxx) faster dispatch from Madurai & Chennai
  const firstTwo = Number(cleaned.slice(0, 2));
  const isSouth = (firstTwo >= 60 && firstTwo <= 64) || (firstTwo >= 50 && firstTwo <= 59);
  const isMetro = ['11', '40', '56', '60', '50', '70', '38', '41'].includes(cleaned.slice(0, 2));

  const etaText = isSouth
    ? `Delivered in 2–4 working days to ${cleaned}`
    : isMetro
      ? `Delivered in 3–5 working days to ${cleaned}`
      : `Delivered in 4–6 working days to ${cleaned}`;

  return {
    pincode: cleaned,
    etaText,
    codNote: 'Cash on delivery on orders up to ₹10,000 · ₹40 fee',
    exchangeNote: '7-day size exchange · Free pickup',
  };
}
