import { useState, useCallback } from 'react';
import type { ColumnWidths } from '../types';

interface UseColumnResizeProps {
  columnWidths: ColumnWidths;
  onWidthsChange: (widths: ColumnWidths) => void;
}

export const useColumnResize = ({ columnWidths, onWidthsChange }: UseColumnResizeProps) => {
  const [resizing, setResizing] = useState<string | null>(null);

  const handleMouseDown = useCallback((column: string) => {
    setResizing(column);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!resizing) return;

      const newWidth = Math.max(100, e.movementX + columnWidths[resizing]);
      onWidthsChange({
        ...columnWidths,
        [resizing]: newWidth,
      });
    },
    [resizing, columnWidths, onWidthsChange]
  );

  const handleMouseUp = useCallback(() => {
    setResizing(null);
  }, []);

  return {
    resizing,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  };
};
