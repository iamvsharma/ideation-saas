import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import NavbarClient from '../NavbarClient';
import { useScroll } from '@/hooks/useScroll';

// --- Mocks ---
jest.mock('@/hooks/useScroll');
jest.mock('@/components/navigation/MobileMenu', () => {
  // eslint-disable-next-line react/display-name
  return (props: any) => (
    <div data-testid="mobile-menu">
      {props.isOpen ? 'Open' : 'Closed'}
      <button data-testid="close-mobile-menu" onClick={props.onClose}>Close</button>
      <div data-testid="mobile-menu-items">{JSON.stringify(props.items)}</div>
      <div data-testid="mobile-logo-label">{props.logoLabel}</div>
    </div>
  );
});

describe('NavbarClient', () => {
  const mockNavItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders children correctly', () => {
    // @ts-ignore
    useScroll.mockReturnValue(false);
    render(
      <NavbarClient navItems={mockNavItems}>
        <div data-testid="child">Logo</div>
      </NavbarClient>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('applies default classes when not scrolled', () => {
    // @ts-ignore
    useScroll.mockReturnValue(false);
    const { container } = render(
      <NavbarClient navItems={mockNavItems}>
        <div>Logo</div>
      </NavbarClient>
    );
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('bg-transparent');
    expect(nav).toHaveClass('h-16');
  });

  it('applies scrolled classes when scrolled past threshold', () => {
    // @ts-ignore
    useScroll.mockReturnValue(true);
    const { container } = render(
      <NavbarClient navItems={mockNavItems}>
        <div>Logo</div>
      </NavbarClient>
    );
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('bg-background/80');
    expect(nav).toHaveClass('backdrop-blur-xl');
    expect(nav).toHaveClass('h-14');
  });

  it('applies additional className when provided', () => {
    // @ts-ignore
    useScroll.mockReturnValue(false);
    const { container } = render(
      <NavbarClient navItems={mockNavItems} className="custom-class">
        <div>Logo</div>
      </NavbarClient>
    );
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('custom-class');
  });

  it('opens mobile menu when clicking trigger button', () => {
    // @ts-ignore
    useScroll.mockReturnValue(false);
    render(
      <NavbarClient navItems={mockNavItems} logoLabel="My App">
        <div>Logo</div>
      </NavbarClient>
    );
    
    const trigger = screen.getByLabelText('Open Mobile Menu');
    fireEvent.click(trigger);
    
    expect(screen.getByTestId('mobile-menu')).toHaveTextContent('Open');
    expect(screen.getByTestId('mobile-logo-label')).toHaveTextContent('My App');
    expect(screen.getByTestId('mobile-menu-items')).toHaveTextContent(JSON.stringify(mockNavItems));
  });

  it('closes mobile menu when onClose is called', () => {
    // @ts-ignore
    useScroll.mockReturnValue(false);
    render(
      <NavbarClient navItems={mockNavItems}>
        <div>Logo</div>
      </NavbarClient>
    );
    
    // Open it first
    fireEvent.click(screen.getByLabelText('Open Mobile Menu'));
    expect(screen.getByTestId('mobile-menu')).toHaveTextContent('Open');
    
    // Close it via mock call
    fireEvent.click(screen.getByTestId('close-mobile-menu'));
    expect(screen.getByTestId('mobile-menu')).toHaveTextContent('Closed');
  });

  it('has correct ARIA label', () => {
    // @ts-ignore
    useScroll.mockReturnValue(false);
    render(
      <NavbarClient navItems={mockNavItems}>
        <div>Logo</div>
      </NavbarClient>
    );
    expect(screen.getByRole('navigation')).toHaveAttribute('aria-label', 'Primary Navigation');
  });
});
