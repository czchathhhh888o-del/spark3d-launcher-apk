import React from 'react';
import type { BookPageData } from '../../types/book';

export const DoctorOrganVisual: React.FC<{ visualKey: string }> = ({ visualKey }) => {
  switch (visualKey) {
    case 'heart':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEE2E2" />
          <path
            d="M40 62C40 62 17 48 17 31C17 22.8 23.4 17 30.8 17C35.2 17 38.4 19.3 40 22.4C41.6 19.3 44.8 17 49.2 17C56.6 17 63 22.8 63 31C63 48 40 62 40 62Z"
            fill="#DC2626"
          />
          <path
            d="M21 38H31L35 30L39 46L44 33L47 38H59"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tooth':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#E0F2FE" />
          <path
            d="M27 21C22 21 19 26 20 33C21 41 24 47 26 57C27 61 31 61 33 56L37 45C38 42 42 42 43 45L47 56C49 61 53 61 54 57C56 47 59 41 60 33C61 26 58 21 53 21C48 21 44 23 40 23C36 23 32 21 27 21Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="2.5"
          />
          <path d="M56 17L58 21L62 23L58 25L56 29L54 25L50 23L54 21Z" fill="#F59E0B" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#CCFBF1" />
          <path
            d="M12 40C19 26 29 21 40 21C51 21 61 26 68 40C61 54 51 59 40 59C29 59 19 54 12 40Z"
            fill="#FFFFFF"
            stroke="#1E40AF"
            strokeWidth="2.5"
          />
          <circle cx="40" cy="40" r="12" fill="#0D9488" />
          <circle cx="40" cy="40" r="5.5" fill="#134E4A" />
          <circle cx="44" cy="36" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    case 'brain':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FCE7F3" />
          <path
            d="M39 21C32 20 26 24 25 30C21 31 19 36 21 41C19 46 22 52 28 53C30 57 36 58 39 55V21Z"
            fill="#F472B6"
            stroke="#BE185D"
            strokeWidth="2"
          />
          <path
            d="M41 21C48 20 54 24 55 30C59 31 61 36 59 41C61 46 58 52 52 53C50 57 44 58 41 55V21Z"
            fill="#FB7185"
            stroke="#BE185D"
            strokeWidth="2"
          />
          <path d="M27 34C31 34 33 37 33 37M47 34C50 35 53 33 53 33M28 45C32 45 34 43 34 43M46 44C49 46 52 45 52 45" stroke="#FFF1F2" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'bone':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF3C7" />
          <path
            d="M27 20C23 18 18 21 19 26C15 28 16 34 21 35L45 59C46 64 52 65 54 61C59 62 62 57 60 53C64 50 63 45 58 44L34 20C33 16 28 16 27 20Z"
            fill="#FFFBEB"
            stroke="#B45309"
            strokeWidth="2.5"
          />
        </svg>
      );
    case 'skin':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FFEDD5" />
          <path d="M16 48C26 42 54 42 64 48V62H16V48Z" fill="#FDBA74" />
          <path d="M16 39C26 33 54 33 64 39V48C54 42 26 42 16 48V39Z" fill="#FED7AA" />
          <path d="M40 16C40 16 50 26 50 32C50 37.5 45.5 41 40 41C34.5 41 30 37.5 30 32C30 26 40 16 40 16Z" fill="#0EA5E9" />
          <circle cx="37" cy="31" r="2" fill="#E0F2FE" />
        </svg>
      );
    case 'ent':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#EDE9FE" />
          <path
            d="M36 22C25 22 20 30 22 39C23 44 27 45 27 50C27 55 31 58 36 58C41 58 43 54 43 51"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M35 30C30 30 28 34 29 38C30 41 34 41 34 46"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M51 25C55 30 58 37 56 45C55 48 51 49 48 47" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'lungs':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#E0F2FE" />
          <path d="M40 16V33M40 33L30 40M40 33L50 40" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
          <path d="M35 28C24 28 17 39 17 51C17 57 22 61 28 60C33 59 36 55 36 49V29Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <path d="M45 28C56 28 63 39 63 51C63 57 58 61 52 60C47 59 44 55 44 49V29Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );
    case 'stomach':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF3C7" />
          <path
            d="M34 18V27C34 31 23 32 22 43C21 54 31 61 42 59C54 57 60 47 57 37C55 30 48 27 43 31C39 34 39 27 39 18"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M31 45C33 50 41 52 47 48" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'kidney':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FCE7F3" />
          <path d="M29 22C21 22 17 31 18 41C19 51 24 58 31 57C36 56 36 49 34 45C32 42 32 38 34 34C36 30 35 22 29 22Z" fill="#E11D48" />
          <path d="M51 22C59 22 63 31 62 41C61 51 56 58 49 57C44 56 44 49 46 45C48 42 48 38 46 34C44 30 45 22 51 22Z" fill="#E11D48" />
          <path d="M35 41L38 62M45 41L42 62" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'child':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <circle cx="40" cy="34" r="15" fill="#FDE68A" stroke="#D97706" strokeWidth="2.2" />
          <path d="M34 21C37 16 44 16 46 21" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="35" cy="33" r="2" fill="#1C1917" />
          <circle cx="45" cy="33" r="2" fill="#1C1917" />
          <path d="M35 40C37 43 43 43 45 40" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M25 60C27 51 53 51 55 60" fill="#10B981" />
        </svg>
      );
    case 'woman':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FAE8FF" />
          <circle cx="40" cy="31" r="13" fill="none" stroke="#A21CAF" strokeWidth="3.5" />
          <path d="M40 44V62M32 53H48" stroke="#A21CAF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M40 36C40 36 33 32 33 28C33 25.8 34.8 24 37 24C38.4 24 39.5 24.8 40 25.8C40.5 24.8 41.6 24 43 24C45.2 24 47 25.8 47 28C47 32 40 36 40 36Z" fill="#EC4899" />
        </svg>
      );
    case 'mind':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#E0E7FF" />
          <path d="M38 19C27 19 20 27 20 37C20 44 24 50 28 54V61H48V53C53 49 58 43 58 35C58 26 49 19 38 19Z" fill="#6366F1" />
          <path d="M28 36C32 32 36 32 39 36C42 40 46 40 50 36" fill="none" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="39" cy="27" r="3" fill="#FDE047" />
        </svg>
      );
    case 'blood':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEE2E2" />
          <path d="M40 16C40 16 57 35 57 47C57 56.4 49.4 64 40 64C30.6 64 23 56.4 23 47C23 35 40 16 40 16Z" fill="#DC2626" />
          <circle cx="34" cy="46" r="4" fill="#FCA5A5" opacity="0.65" />
          <path d="M40 41V51M35 46H45" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'thyroid':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#CCFBF1" />
          <path d="M36 36C27 24 17 28 19 42C20 51 29 55 36 45H44C51 55 60 51 61 42C63 28 53 24 44 36H36Z" fill="#3B82F6" stroke="#1E40AF" strokeWidth="2.2" />
          <circle cx="40" cy="40" r="3.5" fill="#F59E0B" />
        </svg>
      );
    case 'surgeon':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#E0F2FE" />
          <rect x="20" y="20" width="40" height="40" rx="10" fill="#1E40AF" />
          <path d="M40 28V52M28 40H52" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'cancer':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#F3E8FF" />
          <path d="M40 18L58 26V41C58 53 49 60 40 64C31 60 22 53 22 41V26L40 18Z" fill="#9333EA" />
          <path d="M40 30C35 30 33 35 36 40L44 51M40 30C45 30 47 35 44 40L36 51" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'urology':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF9C3" />
          <path d="M25 26C25 41 31 52 40 52C49 52 55 41 55 26C48 31 32 31 25 26Z" fill="#F59E0B" stroke="#A16207" strokeWidth="2.2" />
          <path d="M40 52V63" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'xray':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#0F172A" />
          <line x1="40" y1="20" x2="40" y2="60" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          <path d="M26 27H54M24 35H56M25 43H55M28 51H52" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'physio':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <circle cx="44" cy="22" r="6" fill="#059669" />
          <path d="M42 30L33 44L47 50L44 62M33 44L23 55M30 34L54 32" stroke="#059669" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'allergy':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#ECFDF5" />
          <path d="M40 18L56 25V40C56 51 48 59 40 62C32 59 24 51 24 40V25L40 18Z" fill="#10B981" />
          <circle cx="34" cy="37" r="3" fill="#FEF08A" />
          <circle cx="46" cy="43" r="3" fill="#FEF08A" />
          <circle cx="42" cy="31" r="2.5" fill="#FEF08A" />
        </svg>
      );
    case 'sleep':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#1E1B4B" />
          <path d="M48 22C38 22 30 30 30 40C30 50 38 58 48 58C40 55 37 47 39 38C41 30 45 25 48 22Z" fill="#FDE047" />
          <text x="48" y="34" fill="#A5B4FC" fontSize="12" fontWeight="bold">Z</text>
          <text x="55" y="25" fill="#A5B4FC" fontSize="9" fontWeight="bold">z</text>
        </svg>
      );
    case 'joint':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FFEDD5" />
          <path d="M34 18V33C34 36 46 36 46 33V18M34 62V47C34 44 46 44 46 47V62" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="40" cy="40" r="6" fill="#F97316" opacity="0.7" />
        </svg>
      );
    case 'foot':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#F1F5F9" />
          <path d="M34 20C28 20 26 28 28 38C30 47 26 56 31 60C37 64 49 62 50 54C51 47 45 42 45 33C45 24 41 20 34 20Z" fill="#1E40AF" />
          <circle cx="30" cy="17" r="2.2" fill="#1E40AF" />
          <circle cx="36" cy="16" r="2.2" fill="#1E40AF" />
          <circle cx="42" cy="17" r="2" fill="#1E40AF" />
        </svg>
      );
    case 'aging':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF3C7" />
          <circle cx="34" cy="24" r="7" fill="#D97706" />
          <path d="M34 33V52L27 62M34 52L41 62M34 39L48 43V62" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'emergency':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEE2E2" />
          <rect x="16" y="30" width="38" height="24" rx="5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.5" />
          <path d="M54 36H62L66 44V54H54V36Z" fill="#EF4444" />
          <circle cx="27" cy="56" r="5" fill="#1E293B" />
          <circle cx="56" cy="56" r="5" fill="#1E293B" />
          <path d="M33 36V48M27 42H39" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'nutrition':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <path d="M40 27C31 24 22 30 23 42C24 54 32 60 39 58C40 57.5 40 57.5 41 58C48 60 56 54 57 42C58 30 49 24 40 27Z" fill="#EF4444" />
          <path d="M40 26C41 20 45 17 49 17" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse cx="47" cy="20" rx="5" ry="2.8" fill="#22C55E" />
        </svg>
      );
    default:
      // General physician stethoscope
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#CCFBF1" />
          <path
            d="M25 20V33C25 41 31 46 37 46C43 46 49 41 49 33V20M37 46V53C37 59 42 62 48 62C54 62 57 57 57 52V45"
            fill="none"
            stroke="#1E40AF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="57" cy="42" r="5.5" fill="#3B82F6" stroke="#1E40AF" strokeWidth="2" />
        </svg>
      );
  }
};

export const VegetableVisual: React.FC<{ visualKey: string }> = ({ visualKey }) => {
  switch (visualKey) {
    case 'potato':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF3C7" />
          <ellipse cx="40" cy="42" rx="22" ry="15" transform="rotate(-14 40 42)" fill="#D9A05B" stroke="#92400E" strokeWidth="2.2" />
          <circle cx="32" cy="38" r="1.8" fill="#78350F" />
          <circle cx="46" cy="44" r="1.8" fill="#78350F" />
          <circle cx="42" cy="34" r="1.5" fill="#78350F" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEE2E2" />
          <circle cx="40" cy="44" r="19" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" />
          <path d="M40 20V28M32 25L40 28L48 25M34 30L40 27L46 30" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse cx="32" cy="39" rx="3" ry="6" transform="rotate(-25 32 39)" fill="#FCA5A5" opacity="0.6" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FCE7F3" />
          <path d="M40 16L43 24C53 27 59 35 59 45C59 55 50 62 40 62C30 62 21 55 21 45C21 35 27 27 37 24L40 16Z" fill="#A21CAF" stroke="#701A75" strokeWidth="2" />
          <path d="M40 24C34 30 32 45 40 61M40 24C46 30 48 45 40 61" stroke="#F0ABFC" strokeWidth="1.6" fill="none" opacity="0.7" />
        </svg>
      );
    case 'garlic':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#F5F5F4" />
          <path d="M40 16L44 26C54 29 58 37 58 46C58 55 50 61 40 61C30 61 22 55 22 46C22 37 26 29 36 26L40 16Z" fill="#FFFBEB" stroke="#A8A29E" strokeWidth="2" />
          <path d="M34 28C30 37 31 51 36 60M46 28C50 37 49 51 44 60" stroke="#D6D3D1" strokeWidth="1.8" fill="none" />
        </svg>
      );
    case 'ginger':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF3C7" />
          <path d="M22 45C19 39 24 33 30 35C32 28 40 25 45 31C50 25 58 29 57 37C62 40 60 49 53 50C49 56 38 57 33 52C26 54 23 50 22 45Z" fill="#D99B52" stroke="#92400E" strokeWidth="2" />
          <path d="M32 39L37 42M45 36L49 41" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'carrot':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FFEDD5" />
          <path d="M47 22L57 17M48 24L62 24M45 20L50 13" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <path d="M46 22C52 25 52 32 45 41L23 62C20 64 17 61 19 58L39 25C41 21 44 21 46 22Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <path d="M34 37L39 40M28 46L32 49" stroke="#FED7AA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'chili':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <path d="M48 18C48 18 52 24 48 27" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M46 25C52 28 53 40 44 51C36 60 22 61 20 57C28 54 36 44 38 30C39 25 43 23 46 25Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
        </svg>
      );
    case 'spinach':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <path d="M32 52C21 46 19 29 31 23C40 19 46 31 38 48Z" fill="#16A34A" />
          <path d="M48 52C59 46 61 29 49 23C40 19 34 31 42 48Z" fill="#22C55E" />
          <path d="M36 49L40 64M44 49L40 64" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cauliflower':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#ECFDF5" />
          <path d="M22 44C17 54 27 62 40 62C53 62 63 54 58 44Z" fill="#16A34A" />
          <circle cx="32" cy="36" r="11" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
          <circle cx="48" cy="36" r="11" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.5" />
          <circle cx="40" cy="28" r="12" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="11" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.5" />
        </svg>
      );
    case 'cabbage':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <circle cx="40" cy="41" r="20" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
          <path d="M25 36C31 28 45 26 54 35M27 50C35 55 48 53 55 44" stroke="#DCFCE7" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'okra':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#ECFDF5" />
          <path d="M49 20L54 15" stroke="#14532D" strokeWidth="3" strokeLinecap="round" />
          <path d="M46 21C52 23 53 31 46 43L27 61C24 63 22 61 23 57L38 25C40 20 43 19 46 21Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <path d="M41 25L27 56" stroke="#86EFAC" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'eggplant':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#F3E8FF" />
          <path d="M47 22C53 27 55 42 46 53C38 63 24 61 22 52C20 44 33 39 39 24Z" fill="#7E22CE" stroke="#581C87" strokeWidth="2" />
          <path d="M38 24L44 16L50 25L44 26Z" fill="#16A34A" />
        </svg>
      );
    case 'bitter_gourd':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <ellipse cx="40" cy="41" rx="22" ry="11" transform="rotate(-32 40 41)" fill="#15803D" stroke="#14532D" strokeWidth="2" />
          <circle cx="33" cy="44" r="2.2" fill="#4ADE80" />
          <circle cx="40" cy="40" r="2.2" fill="#4ADE80" />
          <circle cx="47" cy="36" r="2.2" fill="#4ADE80" />
        </svg>
      );
    case 'bottle_gourd':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#ECFDF5" />
          <path d="M44 18C48 18 50 25 49 32C55 37 56 49 48 56C41 62 29 61 26 53C23 45 31 38 37 31C38 24 40 18 44 18Z" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.2" />
        </svg>
      );
    case 'radish':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#F1F5F9" />
          <path d="M45 23L55 15M47 26L61 24" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M45 23C51 27 50 36 42 45L22 61L35 32C38 25 42 21 45 23Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.2" />
        </svg>
      );
    case 'turnip':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FAE8FF" />
          <path d="M40 24L34 14M40 24L46 14" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <path d="M23 39C23 30 31 24 40 24C49 24 57 30 57 39H23Z" fill="#A855F7" />
          <path d="M23 39C23 50 34 57 40 62C46 57 57 50 57 39H23Z" fill="#FFFBEB" stroke="#D6D3D1" strokeWidth="1.8" />
        </svg>
      );
    case 'peas':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <path d="M20 50C25 32 45 20 60 28C56 47 36 58 20 50Z" fill="#15803D" />
          <circle cx="31" cy="45" r="5" fill="#86EFAC" />
          <circle cx="41" cy="39" r="5" fill="#86EFAC" />
          <circle cx="51" cy="33" r="4.5" fill="#86EFAC" />
        </svg>
      );
    case 'cucumber':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#ECFDF5" />
          <rect x="20" y="32" width="42" height="16" rx="8" transform="rotate(-28 40 40)" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <circle cx="32" cy="45" r="1.5" fill="#BBF7D0" />
          <circle cx="42" cy="39" r="1.5" fill="#BBF7D0" />
          <circle cx="50" cy="35" r="1.5" fill="#BBF7D0" />
        </svg>
      );
    case 'pumpkin':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FFEDD5" />
          <path d="M40 20V27" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="40" cy="44" rx="22" ry="16" fill="#EA580C" />
          <ellipse cx="40" cy="44" rx="12" ry="16" fill="#F97316" />
          <ellipse cx="40" cy="44" rx="5" ry="16" fill="#FB923C" />
        </svg>
      );
    case 'bell_pepper':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF9C3" />
          <path d="M40 19V26" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="23" y="26" width="34" height="33" rx="11" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <path d="M35 28V57M45 28V57" stroke="#4ADE80" strokeWidth="1.8" opacity="0.65" />
        </svg>
      );
    case 'broccoli':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <path d="M35 42H45L47 61H33Z" fill="#86EFAC" stroke="#16A34A" strokeWidth="2" />
          <circle cx="31" cy="33" r="10" fill="#15803D" />
          <circle cx="49" cy="33" r="10" fill="#15803D" />
          <circle cx="40" cy="26" r="11" fill="#16A34A" />
        </svg>
      );
    case 'mushroom':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#F5F5F4" />
          <rect x="34" y="40" width="12" height="20" rx="4" fill="#F5F5F4" stroke="#A8A29E" strokeWidth="2" />
          <path d="M20 41C20 26 29 20 40 20C51 20 60 26 60 41Z" fill="#D6D3D1" stroke="#78716C" strokeWidth="2" />
        </svg>
      );
    case 'corn':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF9C3" />
          <ellipse cx="40" cy="36" rx="11" ry="18" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
          <path d="M27 39C27 53 33 61 40 62C47 61 53 53 53 39C48 49 42 53 40 53C38 53 32 49 27 39Z" fill="#22C55E" />
        </svg>
      );
    case 'lemon':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FEF9C3" />
          <ellipse cx="40" cy="42" rx="20" ry="15" transform="rotate(-18 40 42)" fill="#FDE047" stroke="#D97706" strokeWidth="2" />
          <ellipse cx="47" cy="24" rx="6" ry="3" fill="#22C55E" />
        </svg>
      );
    case 'beetroot':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FCE7F3" />
          <path d="M40 26L33 15M40 26L47 15" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 39C24 29 31 24 40 24C49 24 56 29 56 39C56 50 45 56 40 63C35 56 24 50 24 39Z" fill="#9D174D" />
        </svg>
      );
    case 'sweet_potato':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#FFEDD5" />
          <path d="M19 46C25 32 47 26 61 34C56 49 35 56 19 46Z" fill="#BE185D" stroke="#831843" strokeWidth="2" />
        </svg>
      );
    case 'green_beans':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <path d="M22 52C30 39 43 29 57 24" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M26 58C35 45 48 35 60 30" stroke="#22C55E" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'coriander':
    case 'mint':
    case 'fenugreek':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#DCFCE7" />
          <path d="M40 60V28" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="30" cy="38" rx="9" ry="6" transform="rotate(-25 30 38)" fill="#22C55E" />
          <ellipse cx="50" cy="38" rx="9" ry="6" transform="rotate(25 50 38)" fill="#16A34A" />
          <ellipse cx="40" cy="25" rx="7" ry="9" fill="#22C55E" />
        </svg>
      );
    default:
      // Tinda / Arvi / Round gourd
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" aria-hidden="true">
          <rect width="80" height="80" rx="18" fill="#ECFDF5" />
          <circle cx="40" cy="42" r="17" fill="#86EFAC" stroke="#15803D" strokeWidth="2.2" />
          <path d="M40 20V26" stroke="#14532D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};

const GENERATED_ILLUST = {
  doctors: '/src/assets/images/doctors_specialists_hero_1797170596587.jpg',
  vegetables: '/src/assets/images/vegetables_market_hero_1797170595646.jpg',
  family: '/src/assets/images/family_living_room_scene_1797170596743.jpg',
  business: '/src/assets/images/business_success_story_art_1797170595950.jpg',
  cafe: '/src/assets/images/conversation_cafe_scene_1797150457781.jpg',
  desk: '/src/assets/images/reading_desk_illustration_1797150457560.jpg',
  travel: '/src/assets/images/travel_reading_scene_1797150457336.jpg',
};

function resolveHeroImageForPage(page: BookPageData): { src: string; caption: string } | null {
  if (page.illustration) {
    return { src: page.illustration, caption: page.chapterTitle };
  }
  const pn = page.partName.toLowerCase();
  const title = page.chapterTitle.toLowerCase();
  if (page.kind === 'doctors-guide' || pn.includes('doctor') || title.includes('doctor') || title.includes('clinic')) {
    return { src: GENERATED_ILLUST.doctors, caption: 'Medical Specialists & Clinic Guide' };
  }
  if (page.kind === 'vegetables-guide' || pn.includes('vegetable') || title.includes('sabzi')) {
    return { src: GENERATED_ILLUST.vegetables, caption: 'Fresh Vegetables & Market English' };
  }
  if (pn.includes('family') || title.includes('abbu') || title.includes('ammi') || title.includes('bhai') || title.includes('behan')) {
    return { src: GENERATED_ILLUST.family, caption: 'Ghar aur Family Conversations' };
  }
  if (pn.includes('friend') || pn.includes('chat')) {
    return { src: GENERATED_ILLUST.cafe, caption: 'Dostoon Se English Chat & Baat-Cheet' };
  }
  if (pn.includes('stranger') || pn.includes('travel') || pn.includes('airport') || pn.includes('hotel')) {
    return { src: GENERATED_ILLUST.travel, caption: 'Safar aur Bahar Ki Duniya' };
  }
  if (page.kind === 'novel-story') {
    return { src: GENERATED_ILLUST.business, caption: page.novelStory?.category || 'Real Life English Story' };
  }
  return null;
}

export const ChapterTopicVisual: React.FC<{ page: BookPageData }> = ({ page }) => {
  // Cover, TOC, body-parts-guide, and friend-chat/conversation pages with page.illustration render their images inline
  if (page.kind === 'cover' || page.kind === 'toc' || page.kind === 'body-parts-guide') return null;
  if ((page.kind === 'friend-chat' || page.kind === 'conversation') && page.illustration) {
    return null;
  }

  const heroImg = resolveHeroImageForPage(page);
  if (
    heroImg &&
    (page.kind === 'doctors-guide' ||
      page.kind === 'vegetables-guide' ||
      page.kind === 'reading-story' ||
      page.kind === 'conversation' ||
      page.kind === 'novel-story')
  ) {
    return (
      <div className="mb-4 rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#282E38] bg-[#E5E9F0] dark:bg-[#1E242D]">
        <div className="relative aspect-[21/9] max-h-48 w-full">
          <img
            src={heroImg.src}
            alt={heroImg.caption}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 py-2.5">
            <p className="text-xs font-medium text-white/95 truncate">{heroImg.caption}</p>
          </div>
        </div>
      </div>
    );
  }

  // Bespoke lightweight illustrated scene card for every remaining page in the 656+ page book
  let bgClass = 'from-[#EFF6FF] to-[#F5EFE5] dark:from-[#122B27] dark:to-[#181D26]';
  let accentColor = '#1E40AF';
  let badgeText = 'Visual Lesson Scene';
  let captionText = page.chapterRomanTitle;
  let iconType: 'silent' | 'grammar' | 'tenses' | 'qa' | 'dict' | 'daily' | 'plan' | 'quiz' | 'diary' =
    'grammar';

  if (page.kind === 'silent-rules' || page.kind === 'silent-scanner') {
    bgClass = 'from-[#FEF2F2] to-[#FAF5EE] dark:from-[#3A161D] dark:to-[#181D26]';
    accentColor = '#DC2626';
    badgeText = 'Silent Letters Spotlight';
    iconType = 'silent';
  } else if (page.kind === 'tenses-lesson') {
    bgClass = 'from-[#FEF3C7] to-[#FAF5EE] dark:from-[#32240A] dark:to-[#181D26]';
    accentColor = '#D97706';
    badgeText = 'Time & Tenses Timeline';
    iconType = 'tenses';
  } else if (page.kind === 'friend-chat') {
    bgClass = 'from-[#DCFCE7] to-[#EFF6FF] dark:from-[#0F2F21] dark:to-[#172554]';
    accentColor = '#1E40AF';
    badgeText = 'Friend Chat & Replies';
    iconType = 'qa';
  } else if (page.kind === 'qa-pairs' || page.kind === 'qa-drill' || page.kind === 'roleplay-practice') {
    bgClass = 'from-[#E0F2FE] to-[#FAF5EE] dark:from-[#0E293B] dark:to-[#181D26]';
    accentColor = '#0284C7';
    badgeText = 'Two-Way Spoken Practice';
    iconType = 'qa';
  } else if (page.kind === 'dictionary-page' || page.kind === 'vocab-bank') {
    bgClass = 'from-[#EDE9FE] to-[#FAF5EE] dark:from-[#231942] dark:to-[#181D26]';
    accentColor = '#7C3AED';
    badgeText = 'Illustrated Word Treasury';
    iconType = 'dict';
  } else if (page.kind === 'sentence-directory') {
    bgClass = 'from-[#DCFCE7] to-[#FAF5EE] dark:from-[#0F2F21] dark:to-[#181D26]';
    accentColor = '#15803D';
    badgeText = 'Real Life Sentences';
    iconType = 'daily';
  } else if (page.kind === 'study-plan') {
    bgClass = 'from-[#EFF6FF] to-[#FEF9C3]/60 dark:from-[#172554] dark:to-[#2C240B]';
    accentColor = '#1E40AF';
    badgeText = '365-Day Mastery Map';
    iconType = 'plan';
  } else if (page.kind === 'master-quiz') {
    bgClass = 'from-[#FEF9C3] to-[#FAF5EE] dark:from-[#332709] dark:to-[#181D26]';
    accentColor = '#D97706';
    badgeText = 'Practice Challenge';
    iconType = 'quiz';
  } else if (page.kind === 'notebook-back') {
    bgClass = 'from-[#E0F2FE] to-[#FAF5EE] dark:from-[#122638] dark:to-[#181D26]';
    accentColor = '#0369A1';
    badgeText = 'Personal Notebook';
    iconType = 'diary';
  }

  return (
    <div
      className={`mb-4 rounded-xl border border-[#E5DDD0] dark:border-[#282E38] bg-gradient-to-r ${bgClass} p-3.5 flex items-center gap-3.5`}
    >
      <div className="w-14 h-14 rounded-xl bg-white/90 dark:bg-[#14181F] border border-black/5 dark:border-white/10 flex items-center justify-center shrink-0 shadow-xs">
        {iconType === 'silent' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <circle cx="24" cy="24" r="18" fill="#FEE2E2" />
            <text x="12" y="31" fontSize="20" fontWeight="bold" fill="#DC2626" textDecoration="line-through">K</text>
            <text x="25" y="31" fontSize="20" fontWeight="bold" fill="#1C1917">n</text>
          </svg>
        )}
        {iconType === 'tenses' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <circle cx="24" cy="24" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
            <path d="M24 14V24L31 28" stroke="#92400E" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </svg>
        )}
        {iconType === 'qa' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <rect x="6" y="10" width="22" height="16" rx="6" fill="#0284C7" />
            <rect x="20" y="22" width="22" height="16" rx="6" fill="#1E40AF" />
          </svg>
        )}
        {iconType === 'dict' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <rect x="9" y="10" width="14" height="28" rx="3" fill="#7C3AED" />
            <rect x="25" y="12" width="14" height="26" rx="3" fill="#1E40AF" />
            <text x="12" y="28" fontSize="12" fontWeight="bold" fill="#FFFFFF">A</text>
            <text x="28" y="29" fontSize="12" fontWeight="bold" fill="#FFFFFF">Z</text>
          </svg>
        )}
        {iconType === 'daily' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <circle cx="24" cy="24" r="10" fill="#F59E0B" />
            <path d="M24 6V10M24 38V42M6 24H10M38 24H42M11 11L14 14M34 34L37 37M37 11L34 14M14 34L11 37" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        )}
        {iconType === 'plan' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <path d="M8 36L19 18L28 28L38 14" stroke="#1E40AF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="38" cy="14" r="4" fill="#F59E0B" />
          </svg>
        )}
        {iconType === 'quiz' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <path d="M16 12H32V23C32 28 28 32 24 32C20 32 16 28 16 23V12Z" fill="#F59E0B" />
            <path d="M24 32V38M18 38H30" stroke="#A16207" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
        {iconType === 'diary' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <rect x="12" y="8" width="24" height="32" rx="4" fill="#0284C7" />
            <line x1="18" y1="16" x2="30" y2="16" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="18" y1="23" x2="30" y2="23" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="18" y1="30" x2="26" y2="30" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        )}
        {iconType === 'grammar' && (
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <rect x="8" y="14" width="14" height="14" rx="4" fill="#1E40AF" />
            <rect x="26" y="20" width="14" height="14" rx="4" fill="#F59E0B" />
          </svg>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold" style={{ color: accentColor }}>
          {badgeText} · {page.partName}
        </p>
        <p className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB] line-clamp-2">
          {captionText}
        </p>
      </div>
    </div>
  );
};
