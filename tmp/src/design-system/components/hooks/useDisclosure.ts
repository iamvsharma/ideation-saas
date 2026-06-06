'use client';

import { useState, useCallback } from 'react';

export interface UseDisclosureProps {
  defaultIsOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

/**
 * Custom hook to control disclosure overlays (Modals, drawers, collapsible sidebars).
 */
export function useDisclosure({
  defaultIsOpen = false,
  onOpen: onOpenProp,
  onClose: onCloseProp,
}: UseDisclosureProps = {}) {
  const [isOpen, setIsOpen] = useState(defaultIsOpen);

  const onOpen = useCallback(() => {
    setIsOpen(true);
    if (onOpenProp) onOpenProp();
  }, [onOpenProp]);

  const onClose = useCallback(() => {
    setIsOpen(false);
    if (onCloseProp) onCloseProp();
  }, [onCloseProp]);

  const onToggle = useCallback(() => {
    if (isOpen) {
      onClose();
    } else {
      onOpen();
    }
  }, [isOpen, onOpen, onClose]);

  return {
    isOpen,
    onOpen,
    onClose,
    onToggle,
  };
}
export type UseDisclosureReturn = ReturnType<typeof useDisclosure>;
