import type { ReactNode } from 'react';

/** Классы фрейма: общие для Card и CardLink (соответствует Card.astro). */
export const CARD_FRAME =
  'rounded-4xl p-4 border-2 shadow-md bg-zinc-900 min-w-0 transition-transform my-auto';

type CardTitleProps = {
  label: string;
  icon: string;
  /** viewBox иконки, по умолчанию 24×24 */
  viewBox?: string;
};

/** Строка заголовка карточки: иконка + подпись ~/name (соответствует Card.astro). */
export const CardTitle = ({ label, icon, viewBox = '0 0 24 24' }: CardTitleProps) => {
  const [, , w, h] = viewBox.split(/\s+/);

  return (
    <p className="text-xs opacity-60">
      <code>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1.25em"
          height="1.25em"
          viewBox={viewBox}
          className="icon-stuff"
        >
          <path d={`M0 0h${w}v${h}H0z`} fill="none" />
          <path fill="currentColor" d={icon} />
        </svg>{' '}
        {label}
      </code>
    </p>
  );
};

type CardProps = {
  label: string;
  /** Путь иконки (атрибут d), рисуется с fill="currentColor" */
  icon: string;
  /** viewBox иконки, по умолчанию 24×24 */
  viewBox?: string;
  /** Дополнительные классы фрейма */
  className?: string;
  /** Дополнительные классы внешней обёртки (например, flex-1 в flex-строке) */
  wrapperClassName?: string;
  /** Состояние загрузки для скелетонов: role="status" и aria-busy на фрейме */
  busy?: boolean;
  children: ReactNode;
};

/** React-аналог Card.astro: та же обёртка, фрейм и строка заголовка. */
export const Card = ({
  label,
  icon,
  viewBox,
  className = '',
  wrapperClassName = '',
  busy = false,
  children,
}: CardProps) => (
  <div className={`min-w-0 m-1 ${wrapperClassName}`}>
    <div
      className={`${CARD_FRAME} ${className}`}
      role={busy ? 'status' : undefined}
      aria-busy={busy || undefined}
    >
      <CardTitle label={label} icon={icon} viewBox={viewBox} />
      {children}
    </div>
  </div>
);