import { useRouter } from 'expo-router';
import { Alert, StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, Chip, Text } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { CONDITION_OPTIONS } from '@/constants/profileOptions';
import { useProfilesStore } from '@/stores/useProfilesStore';
import { Spacing } from '@/theme/tokens';

export default function ProfilesScreen() {
  const router = useRouter();
  const profiles = useProfilesStore((state) => state.profiles);
  const deleteProfile = useProfilesStore((state) => state.deleteProfile);

  const conditionLabel = (value: string) =>
    CONDITION_OPTIONS.find((option) => option.value === value)?.label ?? value;

  const handleDelete = (id: string) => {
    Alert.alert('Delete profile', 'This will remove the profile from this device.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteProfile(id),
      },
    ]);
  };

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Profiles" />
        <Appbar.Action icon="plus" onPress={() => router.push('/profile-edit?mode=create')} />
      </Appbar.Header>
      <Screen>
        {profiles.length === 0 ? (
          <Card mode="contained">
            <Card.Content style={styles.cardContent}>
              <Text variant="titleSmall">No profiles yet</Text>
              <Text variant="bodySmall">
                Add a caregiver profile to personalize safety checks.
              </Text>
              <Button mode="contained" onPress={() => router.push('/profile-edit?mode=create')}>
                Create profile
              </Button>
            </Card.Content>
          </Card>
        ) : (
          profiles.map((profile) => (
            <Card key={profile.id} mode="contained">
              <Card.Content style={styles.cardContent}>
                <Text variant="titleMedium">{profile.name}</Text>
                <Text variant="bodySmall">
                  {profile.ageGroup} • {profile.currentMedicineIds.length} current medicines
                </Text>
                <View style={styles.chipRow}>
                  {profile.conditions.length === 0 ? (
                    <Chip compact>No conditions listed</Chip>
                  ) : (
                    profile.conditions.slice(0, 4).map((condition) => (
                      <Chip key={condition} compact>
                        {conditionLabel(condition)}
                      </Chip>
                    ))
                  )}
                </View>
              </Card.Content>
              <Card.Actions>
                <Button onPress={() => router.push(`/profile-edit?mode=edit&profileId=${profile.id}`)}>
                  Edit
                </Button>
                <Button textColor="#B3261E" onPress={() => handleDelete(profile.id)}>
                  Delete
                </Button>
              </Card.Actions>
            </Card>
          ))
        )}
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
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
});
