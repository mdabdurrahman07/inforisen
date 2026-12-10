export type PaymentLogo = {
  name: string;
  src: string;
  x: number; // top-left of the 80px white circle
  y: number;
  logoW: number; // inner logo size in px (at 1400 wide)
  logoH: number;
};

const logo = (file: string) => `/images/payments/${file}`;

export const paymentLogos: PaymentLogo[] = [
  { name: "Nexus Pay", src: logo("nexus-pay.png"), x: 659, y: 180, logoW: 50, logoH: 50 },
  { name: "UnionPay", src: logo("unionpay.png"), x: 659, y: 428, logoW: 50, logoH: 50 },
  { name: "Mastercard", src: logo("mastercard.png"), x: 1046, y: 92, logoW: 50, logoH: 30 },
  { name: "American Express", src: logo("american-express.png"), x: 290, y: 92, logoW: 50, logoH: 50 },
  { name: "Visa", src: logo("visa.png"), x: 124, y: 353, logoW: 60, logoH: 33 },
  { name: "Upay", src: logo("upay.png"), x: 1216, y: 353, logoW: 50, logoH: 50 },
  { name: "bKash", src: logo("bkash.png"), x: 436, y: 289, logoW: 60, logoH: 27 },
  { name: "Nagad", src: logo("nagad.png"), x: 882, y: 293, logoW: 60, logoH: 40 },
];

// Three nested ellipses, centred on x = 700
export const paymentRings = [
  { cy: 246, rx: 700, ry: 213 }, // outer
  { cy: 165, rx: 560, ry: 171 }, // middle
  { cy: 93, rx: 386, ry: 118 }, // inner
] as const;

// Small glowing dots sitting on the rings
export const paymentDots = [
  { x: 791, y: 213, size: 13 },
  { x: 399, y: 171, size: 13 },
  { x: 700, y: 342, size: 12 },
  { x: 196, y: 251, size: 12 },
  { x: 1074, y: 301, size: 14 },
  { x: 836, y: 460, size: 13 },
  { x: 370, y: 440, size: 13 },
] as const;