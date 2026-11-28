import React from 'react';
import { ProgramItem } from '../config/brandConfig';

interface ProgramVisualMotifProps {
  motif: ProgramItem['visualMotif'];
  variant?: 'navy' | 'ivory';
  className?: string;
}

/**
 * Distinct architectural SVG illustrations for each curriculum track
 * so individual program pages never repeat identical hero visuals.
 */
export const ProgramVisualMotif: React.FC<ProgramVisualMotifProps> = ({
  motif,
  variant = 'navy',
  className = '',
}) => {
  const strokeMain = variant === 'ivory' ? '#EBE5D9' : '#202F49';
  const accent = '#C1AB87';

  if (motif === 'orbit') {
    return (
      <svg viewBox="0 0 280 220" fill="none" className={className} aria-hidden="true">
        <circle cx="140" cy="110" r="78" stroke={strokeMain} strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="140" cy="110" r="50" stroke={accent} strokeOpacity="0.7" strokeWidth="1.25" strokeDasharray="4 4" />
        <ellipse cx="140" cy="110" rx="102" ry="38" transform="rotate(-18 140 110)" stroke={strokeMain} strokeOpacity="0.45" strokeWidth="1.2" />
        <circle cx="140" cy="110" r="14" fill={strokeMain} />
        <circle cx="208" cy="88" r="5" fill={accent} />
        <circle cx="72" cy="132" r="4.5" fill={strokeMain} />
        <circle cx="140" cy="32" r="4" fill={accent} />
      </svg>
    );
  }

  if (motif === 'lattice') {
    return (
      <svg viewBox="0 0 280 220" fill="none" className={className} aria-hidden="true">
        <polygon points="140,28 214,70 214,150 140,192 66,150 66,70" stroke={strokeMain} strokeOpacity="0.45" strokeWidth="1.3" />
        <polygon points="140,56 188,84 188,136 140,164 92,136 92,84" stroke={accent} strokeOpacity="0.85" strokeWidth="1.2" />
        <line x1="140" y1="28" x2="140" y2="192" stroke={strokeMain} strokeOpacity="0.2" />
        <line x1="66" y1="70" x2="214" y2="150" stroke={strokeMain} strokeOpacity="0.2" />
        <line x1="214" y1="70" x2="66" y2="150" stroke={strokeMain} strokeOpacity="0.2" />
        <circle cx="140" cy="110" r="7" fill={accent} />
        <circle cx="140" cy="28" r="4" fill={strokeMain} />
        <circle cx="214" cy="150" r="4" fill={strokeMain} />
        <circle cx="66" cy="150" r="4" fill={strokeMain} />
      </svg>
    );
  }

  if (motif === 'prism') {
    return (
      <svg viewBox="0 0 280 220" fill="none" className={className} aria-hidden="true">
        <polygon points="140,30 224,174 56,174" stroke={strokeMain} strokeOpacity="0.55" strokeWidth="1.4" />
        <polygon points="140,66 192,158 88,158" stroke={accent} strokeWidth="1.2" />
        <line x1="26" y1="112" x2="112" y2="112" stroke={strokeMain} strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="168" y1="112" x2="254" y2="92" stroke={accent} strokeWidth="1.4" />
        <line x1="168" y1="118" x2="254" y2="124" stroke={strokeMain} strokeOpacity="0.5" strokeWidth="1.2" />
        <line x1="166" y1="124" x2="246" y2="154" stroke={strokeMain} strokeOpacity="0.3" strokeWidth="1" />
        <circle cx="140" cy="116" r="5" fill={accent} />
      </svg>
    );
  }

  if (motif === 'waveform') {
    return (
      <svg viewBox="0 0 280 220" fill="none" className={className} aria-hidden="true">
        <path d="M28 110 C 68 42, 108 42, 140 110 C 172 178, 212 178, 252 110" stroke={strokeMain} strokeWidth="1.5" strokeOpacity="0.65" />
        <path d="M28 110 C 68 68, 108 68, 140 110 C 172 152, 212 152, 252 110" stroke={accent} strokeWidth="1.3" />
        <line x1="28" y1="110" x2="252" y2="110" stroke={strokeMain} strokeOpacity="0.2" strokeDasharray="3 4" />
        <circle cx="84" cy="59" r="4.5" fill={accent} />
        <circle cx="140" cy="110" r="5.5" fill={strokeMain} />
        <circle cx="196" cy="161" r="4.5" fill={accent} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 220" fill="none" className={className} aria-hidden="true">
      <line x1="56" y1="146" x2="110" y2="76" stroke={strokeMain} strokeOpacity="0.35" strokeWidth="1.2" />
      <line x1="110" y1="76" x2="178" y2="62" stroke={accent} strokeWidth="1.4" />
      <line x1="178" y1="62" x2="224" y2="128" stroke={strokeMain} strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="110" y1="76" x2="146" y2="158" stroke={strokeMain} strokeOpacity="0.3" strokeWidth="1.1" />
      <line x1="146" y1="158" x2="224" y2="128" stroke={accent} strokeOpacity="0.8" strokeWidth="1.2" />
      <circle cx="56" cy="146" r="4.5" fill={strokeMain} />
      <circle cx="110" cy="76" r="6" fill={accent} />
      <circle cx="178" cy="62" r="5" fill={strokeMain} />
      <circle cx="224" cy="128" r="5.5" fill={accent} />
      <circle cx="146" cy="158" r="4.5" fill={strokeMain} />
    </svg>
  );
};
