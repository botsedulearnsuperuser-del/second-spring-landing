/** Navigation data for the Floating Navbar on the Second Spring landing. */

export interface FloatingNavLink {
  label: string;
  href: string;
  description?: string;
  /** Iconify icon name (Solar bold-duotone by default). */
  icon?: string;
}

export interface FloatingNavItem {
  label: string;
  /** Plain link when there is no `links` list. */
  href?: string;
  /** Opening the item expands the pill to show these links. */
  links?: FloatingNavLink[];
}

export const FLOATING_NAV_ITEMS: FloatingNavItem[] = [
  { label: 'Peek inside', href: '#peek-inside' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Questions', href: '#questions' },
];

export const FLOATING_NAV_ACTIONS: {
  login: { label: string; href: string } | null;
  cta: { label: string; href: string };
} = {
  login: null,
  cta: { label: 'Pre-order $12', href: '/contact' },
};
