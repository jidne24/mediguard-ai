import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Alert, StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, List, Text } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { clearStorage } from '@/repo/storage';
import { useAppStore } from '@/stores/useAppStore';
import { useProfilesStore } from '@/stores/useProfilesStore';
import { Spacing } from '@/theme/tokens';

export default function SettingsScreen() {
  const router = useRouter();
  const resetDisclaimer = useAppStore((state) => state.resetDisclaimer);
  const clearApp = useAppStore((state) => state.clearAll);
  const clearProfiles = useProfilesStore((state) => state.clearAll);

  const version = Constants.expoConfig?.version ?? '1.0.0';

  const handleResetDisclaimer = () => {
    Alert.alert('Reset disclaimer', 'Require the disclaimer on next app open?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        onPress: async () => {
          await resetDisclaimer();
        },
      },
    ]);
  };

  const handleClearData = () => {
    Alert.alert('Clear all local data', 'This removes all profiles and analyses on this device.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          await clearProfiles();
          await clearApp();
          await clearStorage();
        },
      },
    ]);
  };

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Settings" />
      </Appbar.Header>
      <Screen>
        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleSmall">Privacy & safety</Text>
            <Button mode="outlined" onPress={handleResetDisclaimer}>
              Reset disclaimer
            </Button>
            <Button mode="outlined" onPress={handleClearData}>
              Clear all local data
            </Button>
          </Card.Content>
        </Card>

        <Card mode="contained">
          <Card.Content>
            <List.Item title="App name" description="MediGuard AI" />
            <List.Item title="Version" description={version} />
            <List.Item title="Hackathon" description="MediGuard AI demo build" />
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
  cardContent: {
    gap: Spacing.sm,
  },
});
