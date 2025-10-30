import React, { useId, useState } from "react";
import "./VnaRadioButton.scss";

export interface VnaRadioButtonProps {
  checked: boolean;
  disabled?: boolean;
  label?: string;
  showLabel?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
  style?: React.CSSProperties;
  name: string;
}

/**
 * Radio button custom
 */
export function VnaRadioButton({
  checked,
  disabled = false,
  label = "Label",
  showLabel = true,
  onChange,
  className = "",
  style,
  name,
  ...props
}: VnaRadioButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [focus, setFocus] = useState(false);
  const id = useId();

  // Viền trắng, nền trong suốt
  let borderColor = "var(--color-border-main-primary-press)";
  let backgroundColor = "transparent";
  let chooseColor = "transparent";

  // Hover checked
  if (hovered && checked && !disabled) {
    borderColor = "var(--color-bg-brand-01-secondary-hover)";
    backgroundColor = "var(--color-bg-brand-01-primary)";
    chooseColor = "var(--color-icon-main-white)";
  }
  // Hover Unchecked
  if (hovered && !checked && !disabled) {
    borderColor = "var(--color-border-main-primary-press)";
  }
  // Focus
  if (focus && !disabled) {
    borderColor = "var(--color-bg-brand-01-secondary)";
  }
  // Checked
  if (!hovered && checked && !disabled) {
    backgroundColor = "var(--color-bg-brand-01-primary)";
    borderColor = "transparent";
    chooseColor = "var(--color-icon-main-white)";
  }
  if (disabled) {
    borderColor = "var(--color-border-main-primary)";
    if (checked) {
      backgroundColor = "var(--color-border-main-primary)";
      chooseColor = "var(--color-icon-main-white)";
    } else {
      backgroundColor = "transparent";
      chooseColor = "var(--color-icon-main-white)";
    }
  }

  // Label color
  const labelColor = "var(--color-content-main-bg-white-primary)";

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-open-sans), "Open Sans", Arial, sans-serif',
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "24px",
    height: "24px",
    display: showLabel ? "inline-block" : "none",
    flex: "none",
    order: 1,
    flexGrow: 0,
    color: labelColor,
  };

  const visuallyHidden =
    "vna-absolute vna-w-[24px] vna-h-[24px] vna-opacity-0 vna-pointer-events-none";

  return (
    <label
      htmlFor={id}
      className={`vna-radio-button ${
        disabled ? "vna-radio-button--disabled" : ""
      } ${className}`}
      style={{ width: 24, height: 24, ...style }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocus(true)}
    >
      <input
        id={id}
        type="radio"
        checked={checked}
        disabled={disabled}
        name={name}
        className={visuallyHidden}
        onChange={(e) => !disabled && onChange?.(e.target.checked)}
        tabIndex={0}
        {...props}
      />
      <span
        aria-hidden="true"
        className="vna-radio-button__indicator"
        style={{
          border: `2px solid ${borderColor}`,
          background: backgroundColor,
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          {/* Outline circle */}
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke={chooseColor}
            strokeWidth="4"
            fill="none"
          />
          {/* Dot when checked */}
          {checked && <circle cx="12" cy="12" r="0" fill={chooseColor} />}
        </svg>
      </span>
      <span style={labelStyle} dangerouslySetInnerHTML={{__html: label}}></span>
    </label>
  );
}
