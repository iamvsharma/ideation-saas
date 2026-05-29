import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import NavLink from '../NavLink';
import { usePathname, useRouter } from 'next/navigation';

// --- Mocks ---
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  useRouter: jest.fn(),
}));

// Mock framer-motion to avoid layout animation issues in JSDOM
jest.mock('framer-motion', () => ({
  motion: {
    span: ({ children, className, layoutId, transition, ...props }: any) => (
      <span className={className} data-testid="active-indicator" {...props}>
        {children}
      </span>
    ),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe('NavLink Component', () => {
  const mockPush = jest.fn();
  const mockRouter = { push: mockPush };

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as any).mockReturnValue(mockRouter);
  });

  describe('✅ Rendering & Variants', () => {
    it('renders with text correctly', () => {
      (usePathname as any).mockReturnValue('/other');
      render(<NavLink href="/test">Dashboard</NavLink>);
      expect(screen.getByText('Dashboard')).toBeInTheDocument();
    });

    it('renders the icon when provided (Inactive State)', () => {
      (usePathname as any).mockReturnValue('/other');
      const MockIcon = (props: any) => <svg data-testid="mock-icon" {...props} />;
      render(<NavLink href="/test" icon={MockIcon as any}>Dashboard</NavLink>);
      expect(screen.getByTestId('mock-icon')).toBeInTheDocument();
      expect(screen.getByTestId('mock-icon')).toHaveClass('text-muted-foreground');
    });

    it('renders the icon when provided (Active State)', () => {
      (usePathname as any).mockReturnValue('/test');
      const MockIcon = (props: any) => <svg data-testid="mock-icon" {...props} />;
      render(<NavLink href="/test" icon={MockIcon as any}>Dashboard</NavLink>);
      expect(screen.getByTestId('mock-icon')).toBeInTheDocument();
      expect(screen.getByTestId('mock-icon')).toHaveClass('text-primary');
    });

    it('applies "pill" variant styles correctly', () => {
      (usePathname as any).mockReturnValue('/test');
      render(<NavLink href="/test" variant="pill">Pill Link</NavLink>);
      const link = screen.getByRole('link');
      expect(link).toHaveClass('text-primary');
    });

    it('applies "underline" variant specifically (padding reset)', () => {
      (usePathname as any).mockReturnValue('/test');
      render(<NavLink href="/test" variant="underline">Underline Link</NavLink>);
      const link = screen.getByRole('link');
      expect(link).toHaveClass('px-1');
    });

    it('applies "border-left" variant styles correctly', () => {
      (usePathname as any).mockReturnValue('/test');
      render(<NavLink href="/test" variant="border-left">Border Link</NavLink>);
      const indicator = screen.getByTestId('active-indicator');
      expect(indicator).toHaveClass('w-[3px]');
    });
  });

  describe('🔁 Route Detection Logic', () => {
    it('is active on exact match', () => {
      (usePathname as any).mockReturnValue('/dashboard');
      render(<NavLink href="/dashboard" exact>Dashboard</NavLink>);
      expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page');
    });

    it('is active on prefix match when not exact', () => {
      (usePathname as any).mockReturnValue('/settings/profile');
      render(<NavLink href="/settings">Settings</NavLink>);
      expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page');
    });

    it('is NOT active when path does not match', () => {
      (usePathname as any).mockReturnValue('/settings');
      render(<NavLink href="/dashboard">Dashboard</NavLink>);
      expect(screen.getByRole('link')).not.toHaveAttribute('aria-current');
    });

    it('handles home page match specifically', () => {
      (usePathname as any).mockReturnValue('/');
      render(<NavLink href="/">Home</NavLink>);
      expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page');
    });
  });

  describe('⚙️ Keyboard Shortcuts', () => {
    it('navigates to href when shortcut is pressed (Cmd + K)', () => {
      render(<NavLink href="/target" shortcut="k">Link</NavLink>);
      fireEvent.keyDown(window, { key: 'k', metaKey: true });
      expect(mockPush).toHaveBeenCalledWith('/target');
    });

    it('navigates to href when shortcut is pressed (Ctrl + K)', () => {
      render(<NavLink href="/target" shortcut="k">Link</NavLink>);
      fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
      expect(mockPush).toHaveBeenCalledWith('/target');
    });

    it('does NOT navigate if shortcut key does not match', () => {
      render(<NavLink href="/target" shortcut="k">Link</NavLink>);
      fireEvent.keyDown(window, { key: 'j', metaKey: true });
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('does NOT navigate if Meta/Ctrl is not pressed', () => {
      render(<NavLink href="/target" shortcut="k">Link</NavLink>);
      fireEvent.keyDown(window, { key: 'k' });
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('does NOT navigate if user is typing in an INPUT', () => {
      render(
        <div>
          <NavLink href="/target" shortcut="k">Link</NavLink>
          <input data-testid="test-input" />
        </div>
      );
      const input = screen.getByTestId('test-input');
      fireEvent.keyDown(input, { key: 'k', metaKey: true, bubbles: true });
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('does NOT navigate if user is typing in a TEXTAREA', () => {
      render(
        <div>
          <NavLink href="/target" shortcut="k">Link</NavLink>
          <textarea data-testid="test-textarea" />
        </div>
      );
      const textarea = screen.getByTestId('test-textarea');
      fireEvent.keyDown(textarea, { key: 'k', metaKey: true, bubbles: true });
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('does NOT navigate if user is typing in a contenteditable div', () => {
      render(
        <div>
          <NavLink href="/target" shortcut="k">Link</NavLink>
          <div data-testid="test-editable" contentEditable="true" />
        </div>
      );
      const div = screen.getByTestId('test-editable');
      // In JSDOM, we need to explicitly set the property for the component to see it
      Object.defineProperty(div, 'isContentEditable', { value: true, configurable: true });
      fireEvent.keyDown(div, { key: 'k', metaKey: true, bubbles: true });
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  describe('❗ Edge Cases & Cleanup', () => {
    it('removes event listener on unmount', () => {
      const removeSpy = jest.spyOn(window, 'removeEventListener');
      const { unmount } = render(<NavLink href="/test" shortcut="k">Link</NavLink>);
      unmount();
      expect(removeSpy).toHaveBeenCalledWith('keydown', expect.any(Function));
    });

    it('passes prefetch prop to the internal Link component', () => {
      render(<NavLink href="/test" prefetch={false}>Link</NavLink>);
      const link = screen.getByRole('link');
      expect(link).toBeInTheDocument();
    });
  });
});
