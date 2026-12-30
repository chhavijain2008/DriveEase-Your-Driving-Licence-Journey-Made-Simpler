import driveEaseLogo from '../../assets/images/driveease-logo.webp';

export function BrandLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const iconDim = size === 'sm' ? 24 : size === 'lg' ? 36 : 28;
  const textClass =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <img
        src={driveEaseLogo}
        width={iconDim}
        height={iconDim}
        alt=""
        aria-hidden="true"
        className="shrink-0 object-contain"
      />
      <span className={`font-display font-semibold tracking-tight text-espresso ${textClass}`}>
        DriveEase
      </span>
    </span>
  );
}
