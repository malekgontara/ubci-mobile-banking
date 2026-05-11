import { Stack } from 'expo-router';
import LogoTitle from '../../components/LogoTitle';

export default function RegisterLayout() {
  return (
    <Stack
      screenOptions={{
        headerLeft: () => <LogoTitle />,
        headerTitle: '',
        headerStyle: {
          backgroundColor: '#f8fafc',
        },
      }}
    />
  );
}
