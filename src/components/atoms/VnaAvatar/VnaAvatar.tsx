import React, { forwardRef } from "react";
import { Avatar as AntAvatar } from "antd";
import type { AvatarProps as AntAvatarProps } from "antd/es/avatar";
import "./VnaAvatar.scss";

export type VnaAvatarSize = "sm" | "md" | "lg";
export type VnaAvatarVariant = "default";

export interface VnaAvatarProps extends Omit<AntAvatarProps, "size" | "src"> {
  src?: string;
  alt?: string;
  name?: string;
  size?: VnaAvatarSize;
  variant?: VnaAvatarVariant;
  className?: string;
  style?: React.CSSProperties;
  dataTestId?: string;
  role?: string;
  ariaLabel?: string;
}

const SIZE_MAP = {
  sm: 32,
  md: 40,
  lg: 48,
};

export const VnaAvatar = forwardRef<HTMLSpanElement, VnaAvatarProps>(
  (
    {
      src,
      alt,
      name,
      size = "md",
      className = "",
      style,
      dataTestId,
      ariaLabel,
      ...rest
    },
    ref,
  ) => {
    // Render logic
    let content: React.ReactNode;

    // Nếu có src (ảnh), hiển thị ảnh
    if (src) {
      content = (
        <AntAvatar
          src={src}
          alt={alt || name}
          size={SIZE_MAP[size]}
          className={`vna-avatar vna-avatar--image ${className}`}
          style={style}
          data-testid={dataTestId}
          ref={ref}
          aria-label={ariaLabel || name}
          {...rest}
        />
      );
    }
    // Nếu có name, hiển thị viết tắt
    else if (name) {
      const abbr = name
        .split(" ")
        .map(n => n[0])
        .join("")
        .toUpperCase();
      content = (
        <AntAvatar
          size={SIZE_MAP[size]}
          className={`vna-avatar vna-avatar--name ${className}`}
          style={style}
          data-testid={dataTestId}
          ref={ref}
          aria-label={ariaLabel || name}
          {...rest}
        >
          {abbr}
        </AntAvatar>
      );
    }
    // Nếu không có gì, hiển thị default icon
    else {
      content = (
        <AntAvatar
          size={SIZE_MAP[size]}
          icon={<span className="vna-avatar__icon">👤</span>}
          className={`vna-avatar vna-avatar--default ${className}`}
          style={style}
          data-testid={dataTestId}
          ref={ref}
          aria-label={ariaLabel || "Avatar"}
          {...rest}
        />
      );
    }

    return content;
  },
);

VnaAvatar.displayName = "VnaAvatar";
