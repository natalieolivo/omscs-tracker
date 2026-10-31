import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

export default function ProgressScreen() {
  return (
    <Screen title="Progress">
      <ThemedText themeColor="textSecondary">Degree and semester progress will show here.</ThemedText>
    </Screen>
  );
}
