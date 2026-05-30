import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, Checkbox, Text } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { useAppStore } from '@/stores/useAppStore';
import { Spacing } from '@/theme/tokens';

export default function DisclaimerScreen() {
  const router = useRouter();
  const setDisclaimerAccepted = useAppStore((state) => state.setDisclaimerAccepted);
  const [checked, setChecked] = useState(false);

  const handleAccept = async () => {
    await setDisclaimerAccepted(true);
    router.replace('/');
  };

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.Content title="Disclaimer" />
      </Appbar.Header>
      <Screen>
        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleMedium">Not medical advice</Text>
            <Text variant="bodyMedium">
              MediGuard AI provides educational guidance only. It does not diagnose, treat, or
              replace professional care. Always consult a qualified clinician or pharmacist for
              medical decisions.
            </Text>
            <Text variant="bodySmall">
              Your data stays on this device. No cloud storage, no external web scraping.
            </Text>
          </Card.Content>
        </Card>

        <View style={styles.checkboxRow}>
          <Checkbox status={checked ? 'checked' : 'unchecked'} onPress={() => setChecked(!checked)} />
          <Text variant="bodyMedium">I understand and agree to proceed.</Text>
        </View>

        <Button mode="contained" onPress={handleAccept} disabled={!checked}>
          Continue
        </Button>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  cardContent: {
    gap: Spacing.sm,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
});
