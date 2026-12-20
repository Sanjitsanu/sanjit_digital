import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

export type ButtonVariant = 'primary' | 'outline' | 'whatsapp' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface RippleItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface RippleCircleProps {
  ripple: RippleItem;
  colorClass: string;
}

const RippleCircle: React.FC<RippleCircleProps> = ({ ripple, colorClass }) => {
  const spanRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    el.style.setProperty('--rx', `${ripple.x}px`);
    el.style.setProperty('--ry', `${ripple.y}px`);
    el.style.setProperty('--rsize', `${ripple.size}px`);
  }, [ripple.x, ripple.y, ripple.size]);

  return (
    <span
      ref={spanRef}
      aria-hidden="true"
      className={`sgd-btn-ripple ${colorClass}`}
    />
  );
};

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  disableTilt?: boolean;
  onClick?: (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;
  onKeyDown?: (
    e: React.KeyboardEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;
  className?: string;
  children: React.ReactNode;
  'aria-label'?: string;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
  'aria-haspopup'?: 'menu' | 'listbox' | 'dialog' | boolean;
  'aria-pressed'?: boolean;
  'aria-selected'?: boolean;
  'aria-checked'?: boolean;
  'aria-current'?: 'page' | 'step' | 'location' | boolean;
  role?: string;
  id?: string;
  title?: string;
  tabIndex?: number;
}

/**
 * Reusable Compositor-Optimized Interactive Button & Link Component.
 * Caches bounding rect on pointerenter/pointerdown and updates CSS custom properties via rAF
 * so pointermove never triggers synchronous layout reflows.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  disableTilt = false,
  onClick,
  onKeyDown,
  className = '',
  children,
  id,
  title,
  role,
  tabIndex,
  ...ariaProps
}) => {
  const elRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const cachedRectRef = useRef<DOMRect | null>(null);
  const moveRafRef = useRef<number>(0);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      window.cancelAnimationFrame(moveRafRef.current);
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const applyOriginAndTiltFromRect = (
    clientX: number,
    clientY: number,
    withTilt: boolean
  ) => {
    const el = elRef.current;
    const rect = cachedRectRef.current;
    if (!el || !rect || disabled || rect.width <= 0 || rect.height <= 0) return;

    const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

    el.style.setProperty('--origin-x', `${(relX * 100).toFixed(1)}%`);
    el.style.setProperty('--origin-y', `${(relY * 100).toFixed(1)}%`);

    if (withTilt && !disableTilt) {
      const rx = ((0.5 - relY) * 4.0).toFixed(2);
      const ry = ((relX - 0.5) * 5.0).toFixed(2);
      el.style.setProperty('--tilt-rx', `${rx}deg`);
      el.style.setProperty('--tilt-ry', `${ry}deg`);
    }
  };

  const spawnRipple = (clientX?: number, clientY?: number) => {
    const el = elRef.current;
    if (!el || disabled) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = cachedRectRef.current ?? el.getBoundingClientRect();
    cachedRectRef.current = rect;
    const x =
      typeof clientX === 'number' && clientX > 0
        ? clientX - rect.left
        : rect.width / 2;
    const y =
      typeof clientY === 'number' && clientY > 0
        ? clientY - rect.top
        : rect.height / 2;
    const maxDim = Math.max(rect.width, rect.height);
    const rippleSize = Math.max(120, maxDim * 2.2);

    const idNum = nextIdRef.current++;
    setRipples((prev) => [
      ...prev.slice(-2),
      { id: idNum, x, y, size: rippleSize },
    ]);

    const cleanupTimer = window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== idNum));
    }, 560);
    timersRef.current.push(cleanupTimer);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType === 'touch' || !elRef.current) return;
    cachedRectRef.current = elRef.current.getBoundingClientRect();
    applyOriginAndTiltFromRect(e.clientX, e.clientY, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType === 'touch') return;
    const cx = e.clientX;
    const cy = e.clientY;
    window.cancelAnimationFrame(moveRafRef.current);
    moveRafRef.current = window.requestAnimationFrame(() => {
      applyOriginAndTiltFromRect(cx, cy, true);
    });
  };

  const handlePointerLeave = () => {
    window.cancelAnimationFrame(moveRafRef.current);
    cachedRectRef.current = null;
    setPressed(false);
    const el = elRef.current;
    if (el) {
      el.style.setProperty('--tilt-rx', '0deg');
      el.style.setProperty('--tilt-ry', '0deg');
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || !elRef.current) return;
    cachedRectRef.current = elRef.current.getBoundingClientRect();
    applyOriginAndTiltFromRect(e.clientX, e.clientY, false);
    setPressed(true);
    spawnRipple(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (disabled) return;
    const releaseTimer = window.setTimeout(() => {
      setPressed(false);
    }, 90);
    timersRef.current.push(releaseTimer);
  };

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    if (e.detail === 0) {
      setPressed(true);
      spawnRipple();
      const releaseTimer = window.setTimeout(() => {
        setPressed(false);
      }, 130);
      timersRef.current.push(releaseTimer);
    }
    onClick?.(e);
  };

  const sizeClass = {
    sm: 'px-3.5 py-2 text-xs gap-1.5 rounded-xl',
    md: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
    lg: 'px-7 py-3.5 text-sm sm:text-base gap-2.5 rounded-xl',
    icon: 'w-10 h-10 p-0 rounded-xl',
  }[size];

  const variantClass = {
    primary: 'sgd-btn-primary',
    outline: 'sgd-btn-outline',
    whatsapp: 'sgd-btn-whatsapp',
    ghost: 'sgd-btn-ghost',
  }[variant];

  const pressTintClass =
    variant === 'whatsapp'
      ? 'bg-[#064E3B]'
      : variant === 'ghost'
        ? 'bg-[var(--accent)]'
        : 'bg-[var(--btn-press-bg)]';

  const rippleColorClass =
    variant === 'primary'
      ? 'bg-[var(--accent-2)]/55'
      : variant === 'whatsapp'
        ? 'bg-emerald-200/50'
        : 'bg-[var(--accent)]/40';

  const showShine = variant === 'primary' || variant === 'whatsapp';

  const sharedClasses = [
    'group sgd-btn-base',
    disabled
      ? 'opacity-50 cursor-not-allowed pointer-events-none'
      : 'sgd-btn-motion cursor-pointer',
    'inline-flex items-center justify-center font-semibold whitespace-nowrap shrink-0 select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]',
    sizeClass,
    variantClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const innerContent = (
    <>
      {variant === 'outline' && (
        <span aria-hidden="true" className="sgd-btn-outline-fill" />
      )}
      <span
        aria-hidden="true"
        className={`sgd-btn-press-tint ${pressTintClass}`}
      />
      {showShine && !disabled && (
        <span aria-hidden="true" className="sgd-btn-shine" />
      )}
      {ripples.map((ripple) => (
        <RippleCircle
          key={ripple.id}
          ripple={ripple}
          colorClass={rippleColorClass}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit] w-full">
        {children}
      </span>
    </>
  );

  if (href && !disabled) {
    return (
      <a
        ref={elRef}
        id={id}
        href={href}
        target={target}
        rel={rel}
        title={title}
        role={role}
        tabIndex={tabIndex}
        data-pressed={pressed ? 'true' : 'false'}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onClick={handleClick}
        onKeyDown={onKeyDown}
        className={sharedClasses}
        {...ariaProps}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      id={id}
      type={type}
      disabled={disabled}
      title={title}
      role={role}
      tabIndex={tabIndex}
      data-pressed={pressed ? 'true' : 'false'}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={handleClick}
      onKeyDown={onKeyDown}
      className={sharedClasses}
      {...ariaProps}
    >
      {innerContent}
    </button>
  );
};
