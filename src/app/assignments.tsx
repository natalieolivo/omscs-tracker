import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

export default function AssignmentsScreen() {
  return (
    <Screen title="Assignments">
      <ThemedText themeColor="textSecondary">Nothing due.</ThemedText>
    </Screen>
  );
}
