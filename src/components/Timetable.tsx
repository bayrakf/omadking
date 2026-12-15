/**
 * SBB Fahrplan-Taktik shared visual instruments (`DepartureBoard`, `ProportionBar`, `NowCutRule`).
 *
 * Uses committed railway header surface (`c.railFill` / `c.onRail` / `c.railLine`) and
 * rationed Signal Red (`c.ember`) for the live clock cut-line — zero `gap`, `rowGap`, or `columnGap`.
 */

import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Radius, Space } from '@/constants/theme';
import { Txt, useTheme } from './ui';

export function DepartureBoard({
  statusLabel,
  statusTone = 'accent',
  rightSlot,
  children,
  style,
}: {
  statusLabel: string;
  statusTone?: 'accent' | 'ember' | 'plan' | 'gold';
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const c = useTheme();
  const dotColor =
    statusTone === 'ember'
      ? c.ember
      : statusTone === 'plan'
      ? c.plan
      : statusTone === 'gold'
      ? c.gold
      : c.accent;

  return (
    <View
      style={[
        s.board,
        {
          backgroundColor: c.railFill,
          borderColor: c.railLine,
        },
        style,
      ]}
    >
      <View style={[s.boardTop, { borderBottomColor: c.railLine }]}>
        <View style={s.rowCenter}>
          <View style={[s.signalSquare, { backgroundColor: dotColor }]} />
          <Txt variant="subheading" color={c.onRail} style={{ marginLeft: Space.sm }}>
            {statusLabel}
          </Txt>
        </View>
        {rightSlot ? <View>{rightSlot}</View> : null}
      </View>
      <View style={s.boardBody}>{children}</View>
    </View>
  );
}

export function NowCutRule({ timeHHMM, label }: { timeHHMM: string; label?: string }) {
  const c = useTheme();
  return (
    <View style={s.nowRow} pointerEvents="none">
      <View style={[s.nowBadge, { backgroundColor: c.ember }]}>
        <Txt variant="clock" color={c.onEmber} style={{ fontSize: 11 }}>
          {timeHHMM}
        </Txt>
      </View>
      <View style={[s.nowLine, { backgroundColor: c.ember }]} />
      {label ? (
        <Txt variant="small" color={c.ember} style={{ marginLeft: Space.sm, fontWeight: '600', fontSize: 11 }}>
          {label}
        </Txt>
      ) : null}
    </View>
  );
}

export type ProportionSegment = {
  key: string;
  label: string;
  value: number;
  valueText?: string;
  color: string;
};

export function ProportionBar({
  segments,
  height = 8,
  onDarkRail = false,
  style,
}: {
  segments: ProportionSegment[];
  height?: number;
  onDarkRail?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const c = useTheme();
  const total = Math.max(
    1,
    segments.reduce((sum, seg) => sum + Math.max(0, seg.value), 0)
  );
  const labelColor = onDarkRail ? c.onRailDim : c.textDim;
  const valColor = onDarkRail ? c.onRail : c.text;

  return (
    <View style={style}>
      <View
        style={[
          s.barShell,
          {
            height,
            backgroundColor: onDarkRail ? c.railTrack : c.well,
            borderColor: onDarkRail ? c.railLine : c.line,
          },
        ]}
      >
        {segments.map((seg, i) => {
          const pct = (Math.max(0, seg.value) / total) * 100;
          if (pct <= 0) return null;
          return (
            <View
              key={seg.key}
              style={{
                width: `${pct}%`,
                height: '100%',
                backgroundColor: seg.color,
                borderLeftWidth: i > 0 ? 1 : 0,
                borderLeftColor: onDarkRail ? c.railFill : c.surface,
              }}
            />
          );
        })}
      </View>

      <View style={s.legendWrap}>
        {segments.map((seg, i) => (
          <View
            key={seg.key}
            style={[s.legendItem, i < segments.length - 1 ? { marginRight: Space.md } : null]}
          >
            <View style={[s.legendSwatch, { backgroundColor: seg.color }]} />
            <Txt variant="small" color={labelColor} style={{ marginLeft: 5, fontSize: 12 }}>
              {seg.label}
            </Txt>
            {seg.valueText ? (
              <Txt variant="data" color={valColor} style={{ marginLeft: 4, fontSize: 12 }}>
                {seg.valueText}
              </Txt>
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  board: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  boardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Space.base,
    paddingVertical: Space.md,
    borderBottomWidth: 1,
  },
  boardBody: {
    padding: Space.base,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signalSquare: {
    width: 8,
    height: 8,
    borderRadius: Radius.xs,
  },
  nowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Space.xs,
  },
  nowBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.xs,
    marginRight: Space.sm,
  },
  nowLine: {
    flex: 1,
    height: 2,
  },
  barShell: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: Radius.xs,
    borderWidth: 1,
    overflow: 'hidden',
  },
  legendWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: Space.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  legendSwatch: {
    width: 8,
    height: 8,
    borderRadius: Radius.xs,
  },
});
