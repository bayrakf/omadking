import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Radius, Space } from '@/constants/theme';
import { Button, Card, Divider, Notice, Screen, Tap, Txt, useTheme } from '@/components/ui';
import { Icon } from '@/components/icons';
import { getOfferings, isBillingAvailable, purchase, restore, type Package } from '@/lib/purchases';
import { PREMIUM_CLAIMS } from '@/lib/offer';

/**
 * Offer inventory comes strictly from src/lib/offer.ts (`ALL_GATES`).
 * Structured in SBB timetable clarity so measurement lead, unified claims list,
 * and subscription controls all appear cleanly inside a mobile viewport.
 */
const LEAD = PREMIUM_CLAIMS.slice(0, 2);
const REST = PREMIUM_CLAIMS.slice(2);

export default function PaywallScreen() {
  const c = useTheme();
  const router = useRouter();

  const [packages, setPackages] = useState<Package[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const billing = isBillingAvailable();

  useEffect(() => {
    getOfferings().then((pkgs) => {
      setPackages(pkgs);
      setSelected(pkgs.find((p) => p.period === 'annual')?.identifier ?? pkgs[0]?.identifier ?? null);
    });
  }, []);

  const subscribe = async () => {
    const pkg = packages.find((p) => p.identifier === selected);
    if (!pkg) return setStatus('Subscriptions are not available yet. The free plan keeps working.');
    setBusy(true);
    setStatus(null);
    const res = await purchase(pkg);
    setBusy(false);
    if (res.ok) router.back();
    else if (!res.cancelled) setStatus(res.message ?? 'Purchase failed.');
  };

  const restorePurchases = async () => {
    setBusy(true);
    setStatus(null);
    const res = await restore();
    setBusy(false);
    if (res.ok) router.back();
    else setStatus(res.message ?? 'Nothing to restore.');
  };

  return (
    <Screen tabBar={false} edges={['top', 'bottom']}>
      {/* Compact SBB Header Plate */}
      <View style={[s.topBar, { borderBottomColor: c.lineStrong }]}>
        <View style={{ flex: 1 }}>
          <Txt variant="display" color={c.text}>
            OMADCoach Premium
          </Txt>
          <Txt variant="small" color={c.textDim} style={{ marginTop: 2 }}>
            Measured maintenance from your own eating and weigh-ins, plus the full performance recipe library.
          </Txt>
        </View>
        <Tap onPress={() => router.back()} accessibilityLabel="Close" style={s.closeBtn}>
          <Icon name="close" size={20} color={c.textDim} />
        </Tap>
      </View>

      {/* Free baseline guarantee */}
      <Txt variant="small" color={c.textFaint} style={{ marginTop: Space.sm }}>
        Standard recipes, macro scaling, and calisthenics rep tracking stay unlimited and free.
      </Txt>

      {/* Unified Spec List (LEAD + remaining gated features inside one crisp hairline list) */}
      <Card style={{ marginTop: Space.md, paddingVertical: Space.xs }}>
        {LEAD.map(({ title, body }, i) => (
          <View key={title}>
            {i > 0 && <Divider style={{ marginVertical: Space.sm }} />}
            <View style={s.feature}>
              <Icon name="check" size={16} color={c.accent} strokeWidth={2.4} />
              <View style={{ flex: 1, marginLeft: Space.md }}>
                <Txt variant="subheading" color={c.text}>
                  {title}
                </Txt>
                <Txt variant="small" color={c.textDim} style={{ marginTop: 1 }}>
                  {body}
                </Txt>
              </View>
            </View>
          </View>
        ))}

        <Divider style={{ marginVertical: Space.sm }} />

        {REST.map(({ title }, i) => (
          <View key={title} style={[s.compactFeature, i > 0 ? { borderTopWidth: 1, borderTopColor: c.line } : null]}>
            <Icon name="check" size={14} color={c.textFaint} strokeWidth={2.2} />
            <Txt variant="small" color={c.textDim} style={{ flex: 1, marginLeft: Space.md }}>
              {title}
            </Txt>
          </View>
        ))}
      </Card>

      {/* Subscription Packages & Action — brought inside mobile viewport */}
      <View style={{ marginTop: Space.md }}>
        {packages.length > 0 ? (
          <View style={s.prices}>
            {packages.map((pkg) => {
              const on = selected === pkg.identifier;
              return (
                <Tap
                  key={pkg.identifier}
                  onPress={() => setSelected(pkg.identifier)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  accessibilityLabel={pkg.period}
                  style={s.priceWrap}
                >
                  <View
                    style={[
                      s.price,
                      {
                        borderColor: on ? c.accent : c.lineStrong,
                        backgroundColor: on ? c.accentWash : c.surface,
                      },
                    ]}
                  >
                    <Txt variant="data" color={on ? c.accent : c.textDim}>
                      {pkg.period === 'annual' ? 'Annual · Best value' : pkg.period === 'monthly' ? 'Monthly' : pkg.identifier}
                    </Txt>
                    <Txt variant="heading" color={c.text} style={{ marginTop: 4 }}>
                      {pkg.priceString}
                    </Txt>
                  </View>
                </Tap>
              );
            })}
          </View>
        ) : (
          <Card style={{ marginBottom: Space.md, paddingVertical: Space.md }}>
            <Txt variant="small" color={c.textDim} style={{ textAlign: 'center' }}>
              {billing
                ? 'Loading subscription options…'
                : 'Subscriptions are only available in the iOS and Android apps. Everything on the free plan keeps working here.'}
            </Txt>
          </Card>
        )}

        {busy ? (
          <View style={[s.busy, { backgroundColor: c.well }]}>
            <ActivityIndicator color={c.accent} />
          </View>
        ) : (
          <Button
            label={packages.length === 0 ? 'Unavailable' : 'Subscribe'}
            variant="ember"
            onPress={subscribe}
            disabled={packages.length === 0}
          />
        )}
        {status && <Notice tone="error">{status}</Notice>}

        {billing && (
          <Tap onPress={restorePurchases} disabled={busy} accessibilityLabel="Restore purchases">
            <View style={s.restore}>
              <Txt variant="small" color={c.textDim}>
                Restore purchases
              </Txt>
            </View>
          </Tap>
        )}

        <Txt variant="small" color={c.textFaint} style={s.legal}>
          Subscriptions renew until cancelled. Manage or cancel any time in your App Store or Google Play account.
        </Txt>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingBottom: Space.md,
    borderBottomWidth: 1,
  },
  closeBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Space.sm,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Space.sm,
  },
  compactFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  prices: {
    flexDirection: 'row',
    marginBottom: Space.md,
    marginRight: -Space.sm,
  },
  priceWrap: { flex: 1, marginRight: Space.sm },
  price: {
    borderRadius: Radius.md,
    borderWidth: 1.5,
    padding: Space.md,
    alignItems: 'center',
    minHeight: 68,
    justifyContent: 'center',
  },
  busy: {
    height: 52,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restore: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    marginTop: Space.xs,
  },
  legal: {
    textAlign: 'center',
    marginTop: Space.md,
    lineHeight: 18,
  },
});
