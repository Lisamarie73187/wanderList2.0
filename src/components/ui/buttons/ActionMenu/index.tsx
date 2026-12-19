'use client';

import { Icon } from '../../icons/Icon/index.tsx';
import './ActionMenu.css';
import type { ActionMenuItem } from './types.ts';
import { useActionMenu } from './useActionMenu.ts';

export type { ActionMenuItem } from './types.ts';

export interface ActionMenuProps {
  label: string;
  items: ActionMenuItem[];
}

const itemClass: Record<'true' | 'false', string> = {
  true: 'action-menu__item action-menu__item--danger',
  false: 'action-menu__item',
};

export const ActionMenu = ({ label, items }: ActionMenuProps) => {
  const { isOpen, containerRef, triggerRef, toggle, close } = useActionMenu();

  return (
    <div className="action-menu" ref={containerRef}>
      <button
        type="button"
        ref={triggerRef}
        className="action-menu__trigger"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={toggle}
      >
        <Icon name="more" />
      </button>
      {isOpen && (
        <ul className="action-menu__list" role="menu" aria-label={label}>
          {items.map(({ id, label: itemLabel, onSelect, isDanger = false }) => (
            <li key={id} role="none">
              <button
                type="button"
                role="menuitem"
                className={itemClass[String(isDanger) as 'true' | 'false']}
                onClick={() => {
                  close();
                  onSelect();
                }}
              >
                {itemLabel}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
