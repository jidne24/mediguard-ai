import { useRouter } from 'expo-router';
import { Share, StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, Chip, Divider, List, Text } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { useAppStore } from '@/stores/useAppStore';
import { useProfilesStore } from '@/stores/useProfilesStore';
import { Spacing } from '@/theme/tokens';
import { STATUS_COLORS, STATUS_TITLES } from '@/utils/status';

export default function ResultScreen() {
  const router = useRouter();
  const lastAnalysis = useAppStore((state) => state.lastAnalysis);
  const lastAnalysisRequest = useAppStore((state) => state.lastAnalysisRequest);
  const addMedicineToProfile = useProfilesStore((state) => state.addMedicineToProfile);

  if (!lastAnalysis || !lastAnalysisRequest) {
    return (
      <View style={styles.flex}>
        <Appbar.Header>
          <Appbar.Content title="Result" />
        </Appbar.Header>
        <Screen>
          <Card mode="contained">
            <Card.Content style={styles.cardContent}>
              <Text variant="titleMedium">No analysis yet</Text>
              <Text variant="bodySmall">Start a new scan to see a safety result.</Text>
              <Button mode="contained" onPress={() => router.replace('/scan')}>
                Start analysis
              </Button>
            </Card.Content>
          </Card>
        </Screen>
      </View>
    );
  }

  const handleAdd = async () => {
    await addMedicineToProfile(lastAnalysisRequest.profileId, lastAnalysisRequest.medicineId);
  };

  const handleShare = async () => {
    const message = [
      `MediGuard AI summary for ${lastAnalysis.medicineSummary.brand}`,
      `${STATUS_TITLES[lastAnalysis.status]} (${lastAnalysis.confidence} confidence)`,
      `What it's for: ${lastAnalysis.whatItsFor.join(', ')}`,
      `Recommended action: ${lastAnalysis.recommendedAction}`,
      `Reasons: ${lastAnalysis.reasons.map((reason) => reason.message).join(' | ')}`,
      `Disclaimer: ${lastAnalysis.disclaimers.join(' ')}`,
    ].join('\n');

    await Share.share({ message });
  };

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Result" />
      </Appbar.Header>
      <Screen>
        <Card mode="contained" style={styles.statusCard}>
          <Card.Content style={styles.cardContent}>
            <View style={styles.statusRow}>
              <Chip
                textStyle={{ color: '#FFFFFF' }}
                style={{ backgroundColor: STATUS_COLORS[lastAnalysis.status] }}>
                {STATUS_TITLES[lastAnalysis.status]}
              </Chip>
              <Chip compact>{lastAnalysis.confidence} confidence</Chip>
            </View>
            <Text variant="titleMedium">{lastAnalysis.title}</Text>
            <Text variant="bodySmall">{lastAnalysis.medicineSummary.brand}</Text>
          </Card.Content>
        </Card>

        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleSmall">What it's for</Text>
            {lastAnalysis.whatItsFor.map((item) => (
              <Text key={item} variant="bodySmall">
                • {item}
              </Text>
            ))}
          </Card.Content>
        </Card>

        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleSmall">Safe usage notes</Text>
            {lastAnalysis.safeUsageNotes.map((item) => (
              <Text key={item} variant="bodySmall">
                • {item}
              </Text>
            ))}
          </Card.Content>
        </Card>

        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleSmall">Reasons</Text>
            <List.Accordion title="View detailed reasons">
              {lastAnalysis.reasons.map((reason, index) => (
                <List.Item
                  key={`${reason.type}-${index}`}
                  title={reason.type}
                  description={reason.message}
                />
              ))}
            </List.Accordion>
          </Card.Content>
        </Card>

        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleSmall">Recommended action</Text>
            <Text variant="bodySmall">{lastAnalysis.recommendedAction}</Text>
          </Card.Content>
        </Card>

        <Divider />

        <View style={styles.actionsRow}>
          <Button mode="contained" onPress={handleAdd}>
            Add to current medicines
          </Button>
          <Button mode="outlined" onPress={() => router.replace('/scan')}>
            New analysis
          </Button>
          <Button mode="text" onPress={handleShare}>
            Share summary
          </Button>
        </View>

        <Card mode="outlined">
          <Card.Content style={styles.cardContent}>
            {lastAnalysis.disclaimers.map((text) => (
              <Text key={text} variant="bodySmall">
                {text}
              </Text>
            ))}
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
  statusCard: {
    borderRadius: 20,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardContent: {
    gap: Spacing.sm,
  },
  actionsRow: {
    gap: Spacing.sm,
  },
});
