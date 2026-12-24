import type { ReactNode } from 'react';
import { CARD_FRAME, CardTitle } from './Card';

type CardLinkProps = {
  label: string;
  /** Путь иконки (атрибут d), рисуется с fill="currentColor" */
  icon: string;
  href: string;
  /** viewBox иконки, по умолчанию 24×24 */
  viewBox?: string;
  /** Дополнительные классы фрейма (например, koito) */
  className?: string;
  /** Дополнительные классы внешней обёртки (например, flex-1 в flex-строке) */
  wrapperClassName?: string;
  /** Состояние загрузки для скелетонов: role="status" и aria-busy на фрейме */
  busy?: boolean;
  children: ReactNode;
};

/**
 * Карточка со ссылкой на всю область: сам якорь является фреймом,
 * поэтому :hover и :focus (например, класс koito) приходят на один элемент.
 */
export const CardLink = ({
  label,
  icon,
  href,
  viewBox,
  className = '',
  wrapperClassName = '',
  busy = false,
  children,
}: CardLinkProps) => (
  <div className={`min-w-0 m-1 ${wrapperClassName}`}>
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`no-underline block ${CARD_FRAME} ${className}`}
      role={busy ? 'status' : undefined}
      aria-busy={busy || undefined}
    >
      <CardTitle label={label} icon={icon} viewBox={viewBox} />
      {children}
    </a>
  </div>
);