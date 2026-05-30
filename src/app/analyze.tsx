import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Card, List, Text } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { MEDICINES, getMedicineById } from '@/data/medicines';
import { analyze } from '@/services/analysisService';
import { useAppStore } from '@/stores/useAppStore';
import { useProfilesStore } from '@/stores/useProfilesStore';
import { Spacing } from '@/theme/tokens';
import type { AnalysisRequest } from '@/types';

const STEPS = [
  'Preparing profile',
  'Normalizing medicine',
  'Checking duplicate ingredients',
  'Checking condition cautions',
  'Checking interactions',
  'Writing easy explanation',
];

export default function AnalyzeScreen() {
  const router = useRouter();
  const { medicineId, profileId, source, ocrText } = useLocalSearchParams<{
    medicineId?: string;
    profileId?: string;
    source?: 'ocr' | 'manual';
    ocrText?: string;
  }>();

  const profiles = useProfilesStore((state) => state.profiles);
  const setLastAnalysis = useAppStore((state) => state.setLastAnalysis);

  const profile = useMemo(
    () => profiles.find((item) => item.id === profileId),
    [profiles, profileId],
  );
  const medicine = medicineId ? getMedicineById(medicineId) : undefined;

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let stepIndex = 0;

    const advance = () => {
      if (cancelled) {
        return;
      }
      setCurrentStep(stepIndex);
      if (stepIndex >= STEPS.length - 1) {
        return;
      }
      stepIndex += 1;
      setTimeout(advance, 650);
    };

    advance();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (currentStep !== STEPS.length - 1) {
      return;
    }

    const runAnalysis = async () => {
      if (!profile || !medicine) {
        router.replace('/');
        return;
      }

      const request: AnalysisRequest = {
        profileId: profile.id,
        medicineId: medicine.id,
        source: source ?? 'manual',
        ocrText,
        createdAt: new Date().toISOString(),
      };

      const result = await analyze(request, profile, medicine, MEDICINES);
      await setLastAnalysis(result, request);
      router.replace('/result');
    };

    runAnalysis();
  }, [currentStep, medicine, ocrText, profile, router, setLastAnalysis, source]);

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.Content title="Analyzing" />
      </Appbar.Header>
      <Screen>
        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleMedium">Running safety checks</Text>
            <Text variant="bodySmall">
              This step-by-step process runs entirely on your device using a curated dataset.
            </Text>
            {STEPS.map((step, index) => (
              <List.Item
                key={step}
                title={step}
                left={(props) => (
                  <List.Icon
                    {...props}
                    icon={
                      index < currentStep
                        ? 'check-circle'
                        : index === currentStep
                          ? 'progress-clock'
                          : 'circle-outline'
                    }
                  />
                )}
              />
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
  cardContent: {
    gap: Spacing.xs,
  },
});
