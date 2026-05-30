import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, List, Text } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { useProfilesStore } from '@/stores/useProfilesStore';
import { Spacing } from '@/theme/tokens';

export default function ProfilePickerScreen() {
  const router = useRouter();
  const profiles = useProfilesStore((state) => state.profiles);
  const {
    medicineId,
    source,
    ocrText,
    selectedProfileId,
  } = useLocalSearchParams<{
    medicineId?: string;
    source?: 'ocr' | 'manual';
    ocrText?: string;
    selectedProfileId?: string;
  }>();

  const [selectedId, setSelectedId] = useState<string | null>(selectedProfileId ?? null);

  useEffect(() => {
    if (!selectedId && profiles.length > 0) {
      setSelectedId(profiles[0].id);
    }
  }, [profiles, selectedId]);

  useEffect(() => {
    if (selectedProfileId) {
      setSelectedId(selectedProfileId);
    }
  }, [selectedProfileId]);

  const handleAnalyze = () => {
    if (!medicineId || !selectedId) {
      return;
    }
    router.push({
      pathname: '/analyze',
      params: {
        medicineId,
        profileId: selectedId,
        source: source ?? 'manual',
        ocrText,
      },
    });
  };

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Choose Profile" />
      </Appbar.Header>
      <Screen>
        {profiles.length === 0 ? (
          <Card mode="contained">
            <Card.Content style={styles.cardContent}>
              <Text variant="titleSmall">No profiles yet</Text>
              <Text variant="bodySmall">Create a caregiver profile to personalize the analysis.</Text>
              <Button
                mode="contained"
                onPress={() =>
                  router.push({
                    pathname: '/profile-edit',
                    params: {
                      mode: 'create',
                      returnTo: 'profile-picker',
                      medicineId,
                      source: source ?? 'manual',
                      ocrText,
                    },
                  })
                }>
                Create profile
              </Button>
            </Card.Content>
          </Card>
        ) : (
          <Card mode="contained">
            <Card.Content style={styles.cardContent}>
              {profiles.map((profile) => (
                <List.Item
                  key={profile.id}
                  title={profile.name}
                  description={`${profile.ageGroup} • ${profile.conditions.length} conditions`}
                  onPress={() => setSelectedId(profile.id)}
                  left={(props) => <List.Icon {...props} icon="account" />}
                  right={() =>
                    selectedId === profile.id ? <List.Icon icon="check-circle" /> : null
                  }
                />
              ))}
              <Button
                mode="outlined"
                onPress={() =>
                  router.push({
                    pathname: '/profile-edit',
                    params: {
                      mode: 'create',
                      returnTo: 'profile-picker',
                      medicineId,
                      source: source ?? 'manual',
                      ocrText,
                    },
                  })
                }>
                + Create new profile
              </Button>
            </Card.Content>
          </Card>
        )}

        <Button mode="contained" onPress={handleAnalyze} disabled={!selectedId}>
          Analyze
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
});
