import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Button, Card, Text, TextInput } from 'react-native-paper';

import { Screen } from '@/components/Screen';
import { Spacing } from '@/theme/tokens';

const SAMPLE_OCR = 'IBUPROFEN TABLETS 400MG PAIN RELIEF';

export default function ScanScreen() {
  const router = useRouter();
  const [ocrText, setOcrText] = useState('');

  const handleContinue = () => {
    router.push({
      pathname: '/medicine-select',
      params: { source: 'ocr', ocrText },
    });
  };

  return (
    <View style={styles.flex}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Scan Medicine" />
      </Appbar.Header>
      <Screen>
        <Card mode="contained">
          <Card.Content style={styles.cardContent}>
            <Text variant="titleMedium">Paste OCR text</Text>
            <Text variant="bodySmall">
              Camera OCR can be added later. For now, paste or simulate package text.
            </Text>
            <TextInput
              mode="outlined"
              label="OCR text"
              placeholder="Example: PARACETAMOL 500MG"
              value={ocrText}
              onChangeText={setOcrText}
              multiline
            />
            <View style={styles.buttonRow}>
              <Button mode="outlined" onPress={() => setOcrText(SAMPLE_OCR)}>
                Simulate scan
              </Button>
              <Button mode="contained" onPress={handleContinue} disabled={!ocrText.trim()}>
                Continue
              </Button>
            </View>
          </Card.Content>
        </Card>

        <Button
          mode="text"
          onPress={() =>
            router.push({
              pathname: '/medicine-select',
              params: { source: 'manual' },
            })
          }>
          Skip and select medicine manually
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
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
});
