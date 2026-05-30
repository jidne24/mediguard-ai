import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, Chip, Text } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { useAppStore } from '@/stores/useAppStore';
import { Spacing } from '@/theme/tokens';
import { STATUS_COLORS, STATUS_TITLES } from '@/utils/status';

export default function HomeScreen() {
  const router = useRouter();
  const disclaimerAccepted = useAppStore((state) => state.disclaimerAccepted);
  const lastAnalysis = useAppStore((state) => state.lastAnalysis);
  const isLoading = useAppStore((state) => state.isLoading);

  useEffect(() => {
    if (!isLoading && !disclaimerAccepted) {
      router.replace('/disclaimer');
    }
  }, [disclaimerAccepted, isLoading, router]);

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.Content title="MediGuard AI" subtitle="Personalized AI Pharmacist" />
        <Appbar.Action icon="cog" onPress={() => router.push('/settings')} />
      </Appbar.Header>
      <Screen>
        <Card mode="contained">
          <Card.Content style={styles.heroCard}>
            <Text variant="titleLarge">Scan or select a medicine</Text>
            <Text variant="bodyMedium">
              Get an AI-assisted safety check based on a curated offline dataset.
            </Text>
            <View style={styles.heroActions}>
              <Button mode="contained" onPress={() => router.push('/scan')}>
                Scan Medicine
              </Button>
              <Button mode="outlined" onPress={() => router.push('/profiles')}>
                Profiles
              </Button>
            </View>
          </Card.Content>
        </Card>

        <View style={styles.trustRow}>
          <Chip icon="shield-check" compact>
            Offline dataset
          </Chip>
          <Text variant="bodySmall">No external web scraping or cloud storage.</Text>
        </View>

        {lastAnalysis && (
          <Card mode="contained" style={styles.recentCard}>
            <Card.Content style={styles.recentContent}>
              <View style={styles.recentHeader}>
                <View>
                  <Text variant="titleMedium">Recent analysis</Text>
                  <Text variant="bodySmall">{lastAnalysis.medicineSummary.brand}</Text>
                </View>
                <Chip
                  textStyle={{ color: '#FFFFFF' }}
                  style={{ backgroundColor: STATUS_COLORS[lastAnalysis.status] }}>
                  {STATUS_TITLES[lastAnalysis.status]}
                </Chip>
              </View>
              <Text variant="bodySmall">{lastAnalysis.title}</Text>
            </Card.Content>
            <Card.Actions>
              <Button mode="text" onPress={() => router.push('/result')}>
                View result
              </Button>
            </Card.Actions>
          </Card>
        )}

        <Card mode="outlined">
          <Card.Content>
            <Text variant="titleSmall">Trust & transparency</Text>
            <Text variant="bodySmall">
              MediGuard AI uses a curated local medicine dataset and deterministic rules. It is
              not medical advice.
            </Text>
          </Card.Content>
        </Card>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  heroCard: {
    gap: Spacing.sm,
  },
  heroActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  recentCard: {
    borderRadius: 16,
  },
  recentContent: {
    gap: Spacing.xs,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
