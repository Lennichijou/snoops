import type { IconDefinition, IconPack } from '@boxicons/js';

type BoxIconProps = {
  icon: IconDefinition;
  pack?: IconPack;
  className?: string;
  ariaLabel?: string;
};

const BoxIcon = ({ icon, pack = icon.defaultPack, className, ariaLabel }: BoxIconProps) => {
  const data = icon.packs[pack] ?? icon.packs[icon.defaultPack];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={data.viewBox}
      width="1.25em"
      height="1.25em"
      fill="currentColor"
      className={`icon-stuff align-middle${className ? ` ${className}` : ''}`}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      dangerouslySetInnerHTML={{ __html: data.content }}
    />
  );
};

export default BoxIcon;
