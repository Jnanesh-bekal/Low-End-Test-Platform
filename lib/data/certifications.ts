import { Certification } from "../types";

export const certifications: Certification[] = [
  {
    id: "sorm",
    code: "SORM",
    name: "Securities Operations and Risk Management",
    series: "NISM Series VII",
    image: "/images/books/sorm-5e3213.jpg",
    shelf: "top",
    position: 1,
    description:
      "Covers how trades are cleared and settled and how operational risk is managed in the securities markets.",
    totalQuestions: 600,
    totalSets: 9,
  },
  {
    id: "research-analyst",
    code: "RA",
    name: "Research Analyst",
    series: "NISM Series XV",
    image: "/images/books/ra-84f024.jpg",
    shelf: "top",
    position: 2,
    description:
      "Covers how to research and recommend securities, and the rules that govern research analysts.",
    totalQuestions: 611,
    totalSets: 11,
  },
  {
    id: "mutual-fund-distributors",
    code: "MFD",
    name: "Mutual Fund Distributors",
    series: "NISM Series V-A",
    image: "/images/books/mfd-248bc2.jpg",
    shelf: "top",
    position: 3,
    description:
      "Covers mutual fund products, regulation and investor needs for people who distribute funds.",
    totalQuestions: 700,
    totalSets: 10,
  },
  {
    id: "equity-derivatives",
    code: "EQ",
    name: "Equity Derivatives",
    series: "NISM Series VIII",
    image: "/images/books/eq-d-010278.png",
    shelf: "top",
    position: 4,
    description:
      "Covers futures and options on equities, how they trade and settle, and the risks involved.",
    totalQuestions: 700,
    totalSets: 10,
  },
  {
    id: "commodity-derivatives",
    code: "CD",
    name: "Commodity Derivatives",
    series: "NISM Series XVI",
    image: "/images/books/comman-d-aad10a.jpg",
    shelf: "top",
    position: 5,
    description:
      "Covers futures and options on commodities, how the market works and how contracts are settled.",
    totalQuestions: 350,
    totalSets: 4,
  },
  {
    id: "currency-derivatives",
    code: "CUR",
    name: "Currency Derivatives",
    series: "NISM Series I",
    image: "/images/books/currency-d-2af8f1.jpg",
    shelf: "bottom",
    position: 1,
    description:
      "Covers currency futures and options, exchange rates and how traders manage currency risk.",
    totalQuestions: 44,
    totalSets: 1,
  },
  {
    id: "interest-rate-derivatives",
    code: "IRD",
    name: "Interest Rate Derivatives",
    series: "NISM Series IV",
    image: "/images/books/interest-rate-d-ea455f.webp",
    shelf: "bottom",
    position: 2,
    description:
      "Covers interest rate futures and other rate-linked instruments, and how they are priced and used.",
    totalQuestions: 50,
    totalSets: 1,
  },
  {
    id: "investment-adviser-level-1",
    code: "IA",
    name: "Investment Adviser Level 1",
    series: "NISM Series X-A",
    image: "/images/books/invest-ad-l1-23d47a.png",
    shelf: "bottom",
    position: 3,
    description:
      "Covers the basics of financial planning and the duties of a registered investment adviser.",
    totalQuestions: 400,
    totalSets: 7,
  },
  {
    id: "investment-adviser-level-2",
    code: "IA2",
    name: "Investment Adviser Level 2",
    series: "NISM Series X-B",
    image: "/images/books/invest-ad-l2-7532b2.jpg",
    shelf: "bottom",
    position: 4,
    description:
      "Builds on Level 1 with deeper coverage of portfolio construction, products and client suitability.",
    totalQuestions: 350,
    totalSets: 6,
  },
  {
    id: "merchant-banking",
    code: "MB",
    name: "Merchant Banking",
    series: "NISM Series IX",
    image: "/images/books/merchant-banking-eea7c6.jpg",
    shelf: "bottom",
    position: 5,
    description:
      "Covers how merchant bankers manage public issues, takeovers and other capital-raising work.",
    totalQuestions: 500,
    totalSets: 7,
  },
];

export function getCertificationById(id: string): Certification | undefined {
  return certifications.find((c) => c.id === id);
}
