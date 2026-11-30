import { BoutiqueNewsletterAndFooter } from '../boutique/BoutiqueNewsletterAndFooter';

interface FooterProps {
  onOpenAccount?: () => void;
}

export function Footer({ onOpenAccount }: FooterProps) {
  return <BoutiqueNewsletterAndFooter onOpenAccount={onOpenAccount} />;
}
