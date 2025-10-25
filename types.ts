import type { DieColor } from './constants';

export interface DieProps {
  result: number | null;
  color: DieColor;
  isRolling: boolean;
  onClick: () => void;
}

export interface ControlsProps {
  selectedSides: number;
  onSidesChange: (sides: number) => void;
  selectedColor: DieColor;
  onColorChange: (color: DieColor) => void;
  isRolling: boolean;
}