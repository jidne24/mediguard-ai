import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, Checkbox, SegmentedButtons, Text, TextInput } from 'react-native-paper';
import { z } from 'zod';

import { Screen } from '@/components/Screen';
import { AGE_GROUP_OPTIONS, CONDITION_OPTIONS, PREGNANCY_OPTIONS, SEX_OPTIONS } from '@/constants/profileOptions';
import { MEDICINES, searchMedicines } from '@/data/medicines';
import { useProfilesStore } from '@/stores/useProfilesStore';
import { Spacing } from '@/theme/tokens';
import type { Profile } from '@/types';

const profileSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  ageGroup: z.enum(['child', 'adult', 'elderly']),
  sex: z.enum(['male', 'female', 'other', 'prefer_not_to_say']),
  pregnant: z.enum(['yes', 'no', 'unknown']),
  conditions: z.array(z.string()),
  currentMedicineIds: z.array(z.string()),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileEditScreen() {
  const router = useRouter();
  const profiles = useProfilesStore((state) => state.profiles);
  const upsertProfile = useProfilesStore((state) => state.upsertProfile);
  const {
    mode,
    profileId,
    returnTo,
    medicineId,
    source,
    ocrText,
  } = useLocalSearchParams<{
    mode?: 'create' | 'edit';
    profileId?: string;
    returnTo?: string;
    medicineId?: string;
    source?: 'ocr' | 'manual';
    ocrText?: string;
  }>();

  const existingProfile = profiles.find((profile) => profile.id === profileId);

  const [medQuery, setMedQuery] = useState('');

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: existingProfile?.name ?? '',
      ageGroup: existingProfile?.ageGroup ?? 'adult',
      sex: existingProfile?.sex ?? 'prefer_not_to_say',
      pregnant: existingProfile?.pregnant ?? 'unknown',
      conditions: existingProfile?.conditions ?? [],
      currentMedicineIds: existingProfile?.currentMedicineIds ?? [],
    },
  });

  const selectedConditions = watch('conditions');
  const currentMedicineIds = watch('currentMedicineIds');

  useEffect(() => {
    if (existingProfile) {
      setValue('name', existingProfile.name);
      setValue('ageGroup', existingProfile.ageGroup);
      setValue('sex', existingProfile.sex);
      setValue('pregnant', existingProfile.pregnant);
      setValue('conditions', existingProfile.conditions);
      setValue('currentMedicineIds', existingProfile.currentMedicineIds);
    }
  }, [existingProfile, setValue]);

  const medResults = useMemo(() => searchMedicines(medQuery).slice(0, 6), [medQuery]);

  const toggleCondition = (value: string) => {
    const next = selectedConditions.includes(value)
      ? selectedConditions.filter((item) => item !== value)
      : [...selectedConditions, value];
    setValue('conditions', next, { shouldValidate: true });
  };

  const toggleMedicine = (id: string) => {
    const next = currentMedicineIds.includes(id)
      ? currentMedicineIds.filter((item) => item !== id)
      : [...currentMedicineIds, id];
    setValue('currentMedicineIds', next, { shouldValidate: true });
  };

  const handleSave = async (values: ProfileFormValues) => {
    const now = new Date().toISOString();
    const profile: Profile = {
      id: existingProfile?.id ?? `profile_${Date.now()}`,
      createdAt: existingProfile?.createdAt ?? now,
      updatedAt: now,
      ...values,
    };

    await upsertProfile(profile);

    if (returnTo === 'profile-picker') {
      router.replace({
        pathname: '/profile-picker',
        params: {
          selectedProfileId: profile.id,
          medicineId,
          source,
          ocrText,
        },
      });
      return;
    }

    router.back();
  };

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title={mode === 'edit' ? 'Edit Profile' : 'Create Profile'} />
      </Appbar.Header>
      <Screen>
        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Controller
              control={control}
              name="name"
              render={({ field: { value, onChange } }) => (
                <TextInput
                  mode="outlined"
                  label="Name"
                  value={value}
                  onChangeText={onChange}
                  error={!!errors.name}
                />
              )}
            />
            {errors.name && <Text variant="bodySmall">{errors.name.message}</Text>}

            <Text variant="titleSmall">Age group</Text>
            <Controller
              control={control}
              name="ageGroup"
              render={({ field: { value, onChange } }) => (
                <SegmentedButtons
                  value={value}
                  onValueChange={onChange}
                  buttons={AGE_GROUP_OPTIONS.map((option) => ({
                    value: option.value,
                    label: option.label,
                  }))}
                />
              )}
            />

            <Text variant="titleSmall">Sex</Text>
            <Controller
              control={control}
              name="sex"
              render={({ field: { value, onChange } }) => (
                <SegmentedButtons
                  value={value}
                  onValueChange={onChange}
                  buttons={SEX_OPTIONS.map((option) => ({
                    value: option.value,
                    label: option.label,
                  }))}
                />
              )}
            />

            <Text variant="titleSmall">Pregnancy</Text>
            <Controller
              control={control}
              name="pregnant"
              render={({ field: { value, onChange } }) => (
                <SegmentedButtons
                  value={value}
                  onValueChange={onChange}
                  buttons={PREGNANCY_OPTIONS.map((option) => ({
                    value: option.value,
                    label: option.label,
                  }))}
                />
              )}
            />
          </Card.Content>
        </Card>

        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleSmall">Conditions</Text>
            {CONDITION_OPTIONS.map((condition) => (
              <View key={condition.value} style={styles.checkboxRow}>
                <Checkbox
                  status={selectedConditions.includes(condition.value) ? 'checked' : 'unchecked'}
                  onPress={() => toggleCondition(condition.value)}
                />
                <Text variant="bodySmall">{condition.label}</Text>
              </View>
            ))}
          </Card.Content>
        </Card>

        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleSmall">Current medicines</Text>
            <TextInput
              mode="outlined"
              placeholder="Search medicines"
              value={medQuery}
              onChangeText={setMedQuery}
            />
            <View style={styles.selectedRow}>
              {currentMedicineIds.length === 0 ? (
                <Text variant="bodySmall">No medicines selected.</Text>
              ) : (
                currentMedicineIds.map((id) => {
                  const medicine = MEDICINES.find((item) => item.id === id);
                  return (
                    <Button
                      key={id}
                      mode="outlined"
                      compact
                      onPress={() => toggleMedicine(id)}>
                      {medicine?.brand ?? id}
                    </Button>
                  );
                })
              )}
            </View>
            <View style={styles.resultsRow}>
              {medResults.map((medicine) => (
                <Button
                  key={medicine.id}
                  mode={currentMedicineIds.includes(medicine.id) ? 'contained' : 'outlined'}
                  onPress={() => toggleMedicine(medicine.id)}>
                  {medicine.brand}
                </Button>
              ))}
            </View>
          </Card.Content>
        </Card>

        <View style={styles.actionsRow}>
          <Button mode="outlined" onPress={() => router.back()}>
            Cancel
          </Button>
          <Button mode="contained" onPress={handleSubmit(handleSave)}>
            Save
          </Button>
        </View>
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
  resultsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  selectedRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
});
