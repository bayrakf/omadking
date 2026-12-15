import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, Font, MaxContentWidth, Radius, Motion, Space } from '@/constants/theme';
import { Tap, Txt, useReducedMotion } from '@/components/ui';

/**
 * Approved SBB Fahrplan-Taktik visual composition (Comp 3):
 * - Midnight top strip (`OMADCoach` / `OMAD + Evening Training`)
 * - Vertical 28% monospace clock-gutter anchored by solid Signal Red `17:20 NOW`
 * - Right editorial column led by `"It measures what you burn."` + closing-ruled 4-row matrix
 * - Signal Red full-width primary CTA + on-device honesty footer, followed by hairline explanation timetable.
 */
const SPEC_ROWS = [
  { label: 'Fast', value: '22h' },
  { label: 'Train', value: '18:30' },
  { label: 'Window', value: '18:00–20:00' },
  { label: 'Macros', value: 'Session-scaled' },
] as const;

const VALUE = [
  {
    accent: true,
    title: 'It measures what you burn',
    body: 'Most apps hand you a formula on day one and never revisit it. This one reads your own eating and weigh-ins back and works out what your body actually costs — and says how many days it still needs before it will claim a figure.',
  },
  {
    accent: false,
    title: 'Timing, not guesswork',
    body: 'Tell it when you train. It decides whether you eat before, after, or split around the session, and gives you the clock times.',
  },
  {
    accent: false,
    title: 'Macros that follow the work',
    body: 'Two hours all-out and a rest day are not the same target. Duration and intensity feed straight into the numbers.',
  },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const { width: winWidth, height: winHeight } = useWindowDimensions();
  const reduced = useReducedMotion();
  const pulseX = useRef(new Animated.Value(0)).current;

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted || reduced) {
      pulseX.setValue(1);
      return;
    }
    Animated.timing(pulseX, {
      toValue: 1,
      duration: Motion.base,
      useNativeDriver: false,
    }).start();
  }, [mounted, reduced, pulseX]);

  if (!mounted) return null;

  // Locked to warm station schedule paper (#F7F6EC) & midnight top bar (#14191F) across every element.
  const c = Colors.light;
  const isDesktop = Boolean(winWidth && winWidth >= 900);
  const desktopHeroHeight = Math.min(900, Math.max(760, winHeight || 900));
  const frameWidth = winWidth || 390;
  const frameHeight = Math.round(frameWidth * (1344 / 756));
  const k = frameWidth / 756;

  const headlineSize = Math.min(Math.round(62 * k), 96);
  const headlineLine = Math.round(headlineSize * 1.12);

  const heroSection = isDesktop ? (
    <View style={[s.desktopHeroShell, { width: frameWidth, height: desktopHeroHeight, backgroundColor: c.bg }]}>
      {/* Top Midnight Railway Strip */}
      <View
        style={[
          s.desktopMasthead,
          {
            backgroundColor: c.railFill,
            paddingHorizontal: 56,
          },
        ]}
      >
        <Txt style={{ fontFamily: Font.display, fontSize: 30, lineHeight: 36, color: c.onRail }}>
          OMADCoach
        </Txt>
        <Txt style={{ fontFamily: Font.body, fontSize: 18, lineHeight: 24, color: c.onRailDim }}>
          OMAD + Evening Training
        </Txt>
      </View>

      {/* Main Two-Column Swiss Timetable Split inside Viewport */}
      <View style={s.desktopGrid}>
        <View style={[s.desktopClockRail, { borderRightColor: c.text }]}>
          <View style={s.desktopTimePad}>
            <Txt variant="clock" color={c.text} style={{ fontSize: 28, lineHeight: 34 }}>
              00:00
            </Txt>
          </View>
          <View style={s.desktopTimePad}>
            <Txt variant="clock" color={c.text} style={{ fontSize: 28, lineHeight: 34 }}>
              12:00
            </Txt>
          </View>
          <Animated.View
            style={[
              s.desktopNowBlock,
              {
                backgroundColor: c.ember,
                transform: [{ translateX: pulseX.interpolate({ inputRange: [0, 1], outputRange: [-6, 0] }) }],
              },
            ]}
          >
            <Txt variant="clock" color={c.onEmber} style={{ fontSize: 28, lineHeight: 34 }}>
              17:20
            </Txt>
            <Txt variant="clock" color={c.onEmber} style={{ fontSize: 28, lineHeight: 34 }}>
              NOW
            </Txt>
          </Animated.View>
          <View style={s.desktopTimePad}>
            <Txt variant="clock" color={c.text} style={{ fontSize: 28, lineHeight: 34 }}>
              18:30
            </Txt>
            <Txt variant="clock" color={c.text} style={{ fontSize: 28, lineHeight: 34 }}>
              TRAIN
            </Txt>
          </View>
          <View style={s.desktopTimePad}>
            <Txt variant="clock" color={c.text} style={{ fontSize: 28, lineHeight: 34 }}>
              20:00
            </Txt>
            <Txt variant="clock" color={c.text} style={{ fontSize: 28, lineHeight: 34 }}>
              MEAL
            </Txt>
          </View>
        </View>

        <View style={s.desktopEditorialCol}>
          <View>
            <Txt
              style={{
                fontFamily: Font.display,
                fontSize: 64,
                lineHeight: 72,
                letterSpacing: -0.5,
                color: c.text,
              }}
            >
              It measures what you burn.
            </Txt>
            <Txt
              style={{
                fontFamily: Font.body,
                fontSize: 26,
                lineHeight: 34,
                color: c.text,
                marginTop: 18,
              }}
            >
              Eat once. Time it right.
            </Txt>
          </View>

          <View style={{ marginTop: 28 }}>
            {SPEC_ROWS.map((row, idx) => (
              <View
                key={row.label}
                style={[
                  s.desktopSpecRow,
                  {
                    borderTopWidth: 1,
                    borderTopColor: c.lineStrong,
                    borderBottomWidth: idx === SPEC_ROWS.length - 1 ? 1 : 0,
                    borderBottomColor: c.lineStrong,
                  },
                ]}
              >
                <Txt style={{ fontFamily: Font.body, fontSize: 20, color: c.text }}>
                  {row.label}
                </Txt>
                <Txt style={{ fontFamily: Font.body, fontSize: 20, fontVariant: ['tabular-nums'], color: c.text }}>
                  {row.value}
                </Txt>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Bottom Rule + Full-Bleed CTA Above Desktop Fold */}
      <View style={[s.desktopCtaDock, { borderTopColor: c.text }]}>
        <Tap
          onPress={() => router.replace('/onboarding')}
          accessibilityLabel="Get started — free"
          style={[s.desktopCtaBtn, { backgroundColor: c.ember }]}
        >
          <Txt style={{ fontFamily: Font.bodySemi, fontSize: 22, letterSpacing: 0.3, color: c.onEmber }}>
            Get started — free
          </Txt>
        </Tap>
        <Txt style={{ fontFamily: Font.body, fontSize: 15, color: c.text, textAlign: 'center', marginTop: 12 }}>
          No account needed · On-device
        </Txt>
      </View>
    </View>
  ) : (
    <View style={[s.compFrame, { width: frameWidth, height: frameHeight, backgroundColor: c.bg }]}>
      {/* Top Midnight Railway Strip */}
      <View
        style={[
          s.masthead,
          {
            height: Math.round(frameHeight * 0.09),
            backgroundColor: c.railFill,
            paddingHorizontal: Math.round(30 * k),
          },
        ]}
      >
        <Txt
          style={{
            fontFamily: Font.display,
            fontSize: Math.round(36 * k),
            lineHeight: Math.round(42 * k),
            color: c.onRail,
          }}
        >
          OMADCoach
        </Txt>
        <Txt
          style={{
            fontFamily: Font.body,
            fontSize: Math.round(25 * k),
            lineHeight: Math.round(32 * k),
            color: c.onRailDim,
          }}
        >
          OMAD + Evening Training
        </Txt>
      </View>

      {/* Continuous Vertical Gutter Rule at 28% */}
      <View
        style={{
          position: 'absolute',
          left: '28%',
          top: '9%',
          height: '74.6%',
          width: Math.max(1.5, Math.round(2 * k)),
          backgroundColor: c.text,
          opacity: 0.78,
        }}
      />

      {/* Continuous Horizontal Bottom Rule at 83.6% */}
      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '83.6%',
          height: Math.max(1.5, Math.round(2 * k)),
          backgroundColor: c.text,
          opacity: 0.85,
        }}
      />

      {/* Left Monospace Clock Gutter */}
      <View style={[s.gutterTime, { top: '15.2%', left: '3.2%', width: '22%' }]}>
        <Txt variant="clock" color={c.text} style={{ fontSize: Math.round(36 * k), lineHeight: Math.round(40 * k) }}>
          00:00
        </Txt>
      </View>

      <View style={[s.gutterTime, { top: '27.4%', left: '3.2%', width: '22%' }]}>
        <Txt variant="clock" color={c.text} style={{ fontSize: Math.round(36 * k), lineHeight: Math.round(40 * k) }}>
          12:00
        </Txt>
      </View>

      {/* Signal Red NOW Block */}
      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          top: '38.2%',
          width: '28%',
          height: '11.6%',
          backgroundColor: c.ember,
          justifyContent: 'center',
          paddingLeft: Math.round(24 * k),
          transform: [{ translateX: pulseX.interpolate({ inputRange: [0, 1], outputRange: [-6, 0] }) }],
        }}
      >
        <Txt variant="clock" color={c.onEmber} style={{ fontSize: Math.round(35 * k), lineHeight: Math.round(43 * k) }}>
          17:20
        </Txt>
        <Txt variant="clock" color={c.onEmber} style={{ fontSize: Math.round(35 * k), lineHeight: Math.round(43 * k) }}>
          NOW
        </Txt>
      </Animated.View>

      <View style={[s.gutterTime, { top: '54.8%', left: '3.2%', width: '22%' }]}>
        <Txt variant="clock" color={c.text} style={{ fontSize: Math.round(35 * k), lineHeight: Math.round(43 * k) }}>
          18:30
        </Txt>
        <Txt variant="clock" color={c.text} style={{ fontSize: Math.round(35 * k), lineHeight: Math.round(43 * k) }}>
          TRAIN
        </Txt>
      </View>

      <View style={[s.gutterTime, { top: '69.6%', left: '3.2%', width: '22%' }]}>
        <Txt variant="clock" color={c.text} style={{ fontSize: Math.round(35 * k), lineHeight: Math.round(43 * k) }}>
          20:00
        </Txt>
        <Txt variant="clock" color={c.text} style={{ fontSize: Math.round(35 * k), lineHeight: Math.round(43 * k) }}>
          MEAL
        </Txt>
      </View>

      {/* Right Main Editorial Column */}
      <View style={{ position: 'absolute', left: '33%', top: '24.8%', width: '63%' }}>
        <Txt
          style={{
            fontFamily: Font.display,
            fontSize: headlineSize,
            lineHeight: headlineLine,
            letterSpacing: -0.5,
            color: c.text,
          }}
        >
          It measures{'\n'}what you burn.
        </Txt>
      </View>

      <View style={{ position: 'absolute', left: '33%', top: '38.2%', width: '63%' }}>
        <Txt
          style={{
            fontFamily: Font.body,
            fontSize: Math.round(35 * k),
            lineHeight: Math.round(42 * k),
            color: c.text,
          }}
        >
          Eat once. Time it right.
        </Txt>
      </View>

      {/* 4-Row Tabular Spec Matrix with Closing Bottom Hairline */}
      <View style={{ position: 'absolute', left: '33%', top: '45.2%', width: '63%' }}>
        {SPEC_ROWS.map((row, idx) => (
          <View
            key={row.label}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTopWidth: 1,
              borderTopColor: c.lineStrong,
              borderBottomWidth: idx === SPEC_ROWS.length - 1 ? 1 : 0,
              borderBottomColor: c.lineStrong,
              height: Math.round(74 * k),
            }}
          >
            <Txt
              style={{
                fontFamily: Font.body,
                fontSize: Math.round(32 * k),
                lineHeight: Math.round(38 * k),
                color: c.text,
              }}
            >
              {row.label}
            </Txt>
            <Txt
              style={{
                fontFamily: Font.body,
                fontSize: Math.round(32 * k),
                lineHeight: Math.round(38 * k),
                fontVariant: ['tabular-nums'],
                color: c.text,
              }}
            >
              {row.value}
            </Txt>
          </View>
        ))}
      </View>

      {/* Full-Width Signal Red Primary Action Plate */}
      <View style={{ position: 'absolute', left: '4%', top: '85.8%', width: '92%', height: '8%' }}>
        <Tap
          onPress={() => router.replace('/onboarding')}
          accessibilityLabel="Get started — free"
          style={[
            s.heroCta,
            {
              backgroundColor: c.ember,
            },
          ]}
        >
          <Txt
            style={{
              fontFamily: Font.bodySemi,
              fontSize: Math.round(32 * k),
              letterSpacing: 0.3,
              color: c.onEmber,
              textAlign: 'center',
            }}
          >
            Get started — free
          </Txt>
        </Tap>
      </View>

      {/* Privacy Footer Line */}
      <View style={{ position: 'absolute', left: '8%', top: '95.0%', width: '84%', alignItems: 'center' }}>
        <Txt
          style={{
            fontFamily: Font.body,
            fontSize: Math.round(25 * k),
            lineHeight: Math.round(32 * k),
            color: c.text,
            textAlign: 'center',
          }}
        >
          No account needed · On-device
        </Txt>
      </View>
    </View>
  );

  const content = (
    <View style={[s.scroll, { backgroundColor: c.bg }]}>
      {heroSection}

      {/* Below-the-Fold Explanation Timetable (Explicit Colors.light palette, hairline rows, zero section numbers) */}
      <View
        style={[
          s.belowFold,
          {
            maxWidth: isDesktop ? 1328 : MaxContentWidth,
            width: '100%',
            paddingHorizontal: isDesktop ? 56 : Space.base,
          },
        ]}
      >
        <Txt
          variant="body"
          color={c.textDim}
          style={{ marginBottom: Space.lg, fontSize: isDesktop ? 17 : 14 }}
        >
          Standard meal scaling and calisthenics tracking are free. No account needed — your data stays on your device.
        </Txt>

        {isDesktop ? (
          <View style={s.desktopValueGrid}>
            {VALUE.map((v, i) => (
              <View
                key={v.title}
                style={[
                  s.desktopValueCol,
                  {
                    borderTopColor: v.accent ? c.ember : c.lineStrong,
                    marginRight: i < VALUE.length - 1 ? 32 : 0,
                  },
                ]}
              >
                <Txt variant="heading" color={c.text} style={{ fontSize: 22, lineHeight: 28 }}>
                  {v.title}
                </Txt>
                <Txt variant="body" color={c.textDim} style={{ marginTop: Space.sm, fontSize: 16, lineHeight: 24 }}>
                  {v.body}
                </Txt>
              </View>
            ))}
          </View>
        ) : (
          VALUE.map((v, i) => (
            <View
              key={v.title}
              style={[
                s.valueRow,
                {
                  borderTopWidth: i === 0 ? 1 : 0,
                  borderBottomWidth: 1,
                  borderColor: c.lineStrong,
                  paddingVertical: Space.base,
                },
              ]}
            >
              <Txt variant="heading" color={c.text} style={{ fontSize: 16 }}>
                {v.title}
              </Txt>
              <Txt variant="body" color={c.textDim} style={{ marginTop: Space.xs, fontSize: 14 }}>
                {v.body}
              </Txt>
            </View>
          ))
        )}

        <View style={s.footer}>
          <Tap
            onPress={() => router.replace('/onboarding')}
            accessibilityLabel="Start your first plan"
            style={[s.lightCtaBtn, { backgroundColor: c.ember }]}
          >
            <Txt variant="subheading" color={c.onEmber} style={{ fontSize: isDesktop ? 18 : 16 }}>
              Start your first plan
            </Txt>
          </Tap>

          <Txt
            variant="small"
            color={c.textDim}
            style={[s.disclaimer, { fontSize: isDesktop ? 14 : 13 }]}
          >
            General nutrition and training guidance, not medical advice. Talk to a clinician before starting
            extended fasting, particularly during pregnancy, with diabetes, or alongside medication.
          </Txt>
          <Txt variant="clock" color={c.textFaint} style={{ textAlign: 'center', marginTop: Space.lg, fontSize: 12 }}>
            © {new Date().getFullYear()} OMADCoach
          </Txt>
        </View>
      </View>
    </View>
  );

  if (Platform.OS === 'web') {
    return content;
  }

  return (
    <SafeAreaView style={[s.flex, { backgroundColor: c.bg }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {content}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  flex: { flex: 1 },
  scroll: {
    alignItems: 'center',
    paddingBottom: Space.hero,
  },
  desktopHeroShell: {
    overflow: 'hidden',
  },
  desktopMasthead: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  desktopGrid: {
    flex: 1,
    flexDirection: 'row',
  },
  desktopClockRail: {
    width: '25%',
    borderRightWidth: 2,
    justifyContent: 'space-between',
    paddingVertical: 22,
  },
  desktopTimePad: {
    paddingHorizontal: 56,
  },
  desktopNowBlock: {
    paddingVertical: 14,
    paddingHorizontal: 56,
  },
  desktopEditorialCol: {
    flex: 1,
    paddingHorizontal: 64,
    paddingVertical: 32,
    justifyContent: 'space-between',
  },
  desktopSpecRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 58,
  },
  desktopCtaDock: {
    borderTopWidth: 2,
    paddingHorizontal: 56,
    paddingTop: 20,
    paddingBottom: 18,
  },
  desktopCtaBtn: {
    height: 60,
    borderRadius: Radius.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  desktopValueGrid: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  desktopValueCol: {
    flex: 1,
    borderTopWidth: 2,
    paddingTop: Space.md,
  },
  compFrame: {
    position: 'relative',
    overflow: 'hidden',
  },
  masthead: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gutterTime: {
    position: 'absolute',
  },
  heroCta: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: Radius.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  belowFold: {
    paddingTop: Space.xl,
  },
  valueRow: {},
  lightCtaBtn: {
    minHeight: 52,
    borderRadius: Radius.xs,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Space.lg,
  },
  footer: { marginTop: Space.xl },
  disclaimer: { textAlign: 'center', marginTop: Space.lg, lineHeight: 20 },
});
