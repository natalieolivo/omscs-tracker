import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

export default function CoursesScreen() {
  return (
    <Screen title="Courses">
      <ThemedText themeColor="textSecondary">No courses yet.</ThemedText>
    </Screen>
  );
}
