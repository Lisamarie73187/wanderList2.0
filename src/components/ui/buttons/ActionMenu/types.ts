export interface ActionMenuItem {
  id: string;
  label: string;
  onSelect: () => void;
  isDanger?: boolean;
}
