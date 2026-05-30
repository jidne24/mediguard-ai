import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, Chip, Divider, List, ProgressBar, Text, TextInput } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { MEDICINES, getMedicineById, searchMedicines } from '@/data/medicines';
import { suggestMedicines } from '@/services/ocrService';
import { Spacing } from '@/theme/tokens';
import type { Medicine } from '@/types';

export default function MedicineSelectScreen() {
  const router = useRouter();
  const { source, ocrText } = useLocalSearchParams<{
    source?: 'ocr' | 'manual';
    ocrText?: string;
  }>();

  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const suggestions = useMemo(() => {
    if (source === 'ocr' && ocrText) {
      return suggestMedicines(ocrText, MEDICINES);
    }
    return [];
  }, [ocrText, source]);

  useEffect(() => {
    if (!selectedId && suggestions.length > 0) {
      setSelectedId(suggestions[0].medicine.id);
    }
  }, [selectedId, suggestions]);

  const results = useMemo(() => searchMedicines(query), [query]);
  const selectedMedicine = selectedId ? getMedicineById(selectedId) : undefined;

  const handleNext = () => {
    if (!selectedId) {
      return;
    }
    router.push({
      pathname: '/profile-picker',
      params: {
        medicineId: selectedId,
        source: source ?? 'manual',
        ocrText,
      },
    });
  };

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Select Medicine" />
      </Appbar.Header>
      <Screen>
        {source === 'ocr' && suggestions.length > 0 && (
          <Card mode="contained" style={styles.sectionCard}>
            <Card.Content style={styles.cardContent}>
              <Text variant="titleMedium">OCR candidates</Text>
              {suggestions.map((candidate) => (
                <Card key={candidate.medicine.id} mode="outlined" style={styles.candidateCard}>
                  <Card.Content style={styles.candidateContent}>
                    <View style={styles.candidateHeader}>
                      <Text variant="titleSmall">{candidate.medicine.brand}</Text>
                      <Chip compact>{candidate.confidence} confidence</Chip>
                    </View>
                    <ProgressBar progress={1 - candidate.score} />
                    <Button
                      mode={selectedId === candidate.medicine.id ? 'contained' : 'outlined'}
                      onPress={() => setSelectedId(candidate.medicine.id)}>
                      {selectedId === candidate.medicine.id ? 'Selected' : 'Choose'}
                    </Button>
                  </Card.Content>
                </Card>
              ))}
            </Card.Content>
          </Card>
        )}

        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleMedium">Search medicine</Text>
            <TextInput
              mode="outlined"
              placeholder="Type brand or generic name"
              value={query}
              onChangeText={setQuery}
            />
          </Card.Content>
        </Card>

        <Card mode="outlined" style={styles.sectionCard}>
          <Card.Content style={styles.cardContent}>
            <Text variant="titleSmall">Results</Text>
            {results.slice(0, 8).map((medicine) => (
              <List.Item
                key={medicine.id}
                title={medicine.brand}
                description={medicine.ingredients.map((ing) => ing.name).join(', ')}
                onPress={() => setSelectedId(medicine.id)}
                left={(props) => <List.Icon {...props} icon="pill" />}
                right={() =>
                  selectedId === medicine.id ? <List.Icon icon="check-circle" /> : null
                }
              />
            ))}
          </Card.Content>
        </Card>

        {selectedMedicine && (
          <MedicineDetailCard medicine={selectedMedicine} />
        )}

        <Button mode="contained" onPress={handleNext} disabled={!selectedId}>
          Choose Profile
        </Button>
      </Screen>
    </View>
  );
}

function MedicineDetailCard({ medicine }: { medicine: Medicine }) {
  return (
    <Card mode="contained">
      <Card.Content style={styles.cardContent}>
        <Text variant="titleMedium">{medicine.brand}</Text>
        <Text variant="bodySmall">
          Ingredients: {medicine.ingredients.map((ing) => ing.name).join(', ')}
        </Text>
        <Divider style={styles.divider} />
        <Text variant="bodySmall">Class tags</Text>
        <View style={styles.chipRow}>
          {medicine.classTags.map((tag) => (
            <Chip key={tag} compact>
              {tag.replace(/_/g, ' ')}
            </Chip>
          ))}
        </View>
        <Text variant="bodySmall">What it is for</Text>
        <View style={styles.chipRow}>
          {medicine.indicationTags.map((tag) => (
            <Chip key={tag} compact>
              {tag.replace(/_/g, ' ')}
            </Chip>
          ))}
        </View>
        <Text variant="bodySmall">Warnings</Text>
        <View style={styles.chipRow}>
          {medicine.warningTags.map((tag) => (
            <Chip key={tag} compact>
              {tag.replace(/_/g, ' ')}
            </Chip>
          ))}
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  sectionCard: {
    borderRadius: 16,
  },
  cardContent: {
    gap: Spacing.sm,
  },
  candidateCard: {
    marginTop: Spacing.sm,
  },
  candidateContent: {
    gap: Spacing.sm,
  },
  candidateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  divider: {
    marginVertical: Spacing.xs,
  },
});
