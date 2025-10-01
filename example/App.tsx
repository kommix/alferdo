import React, { useState } from 'react';
import { ScrollView, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, theme, Box, Text, Button, Input, Card } from '@kommix/alferdo';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['top']}>
          <StatusBar barStyle="dark-content" />
          <ScrollView showsVerticalScrollIndicator={false}>

            {/* Hero Section */}
            <Box paddingHorizontal="m" paddingTop="xl" paddingBottom="l">
              <Text variant="3xl" marginBottom="s" color="text">
                Alferdo
              </Text>
              <Text variant="m" color="textMuted">
                Minimal UI kit for Expo apps
              </Text>
            </Box>

            {/* Login Form Example */}
            <Box paddingHorizontal="m" marginBottom="xl">
              <Card variant="elevated" padding="l">
                <Text variant="2xl" marginBottom="xs" color="text">
                  Welcome Back
                </Text>
                <Text variant="s" marginBottom="l" color="textMuted">
                  Sign in to continue
                </Text>

                <Input
                  placeholder="Email address"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Input
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />

                <Box marginTop="s">
                  <Button
                    label={loading ? "Signing in..." : "Sign In"}
                    variant="primary"
                    fullWidth
                    loading={loading}
                    onPress={handleSubmit}
                  />

                  <Button
                    label="Create Account"
                    variant="secondary"
                    fullWidth
                    onPress={() => {}}
                  />
                </Box>
              </Card>
            </Box>

            {/* Grayscale Palette */}
            <Box paddingHorizontal="m" marginBottom="xl">
              <Text variant="xl" marginBottom="m" color="text">
                Color System
              </Text>
              <Box flexDirection="row" gap="xs" marginBottom="s">
                <Box flex={1} backgroundColor="cloud" height={60} borderRadius="m" />
                <Box flex={1} backgroundColor="smoke" height={60} borderRadius="m" />
                <Box flex={1} backgroundColor="steel" height={60} borderRadius="m" />
              </Box>
              <Box flexDirection="row" gap="xs" marginBottom="s">
                <Box flex={1} backgroundColor="space" height={60} borderRadius="m" />
                <Box flex={1} backgroundColor="graphite" height={60} borderRadius="m" />
                <Box flex={1} backgroundColor="arsenic" height={60} borderRadius="m" />
              </Box>
              <Box flexDirection="row" gap="xs">
                <Box flex={1} backgroundColor="phantom" height={60} borderRadius="m" />
                <Box flex={1} backgroundColor="black" height={60} borderRadius="m" />
                <Box flex={1} backgroundColor="white" height={60} borderRadius="m" borderWidth={1} borderColor="steel" />
              </Box>
            </Box>

            {/* Typography */}
            <Box paddingHorizontal="m" marginBottom="xl">
              <Text variant="xl" marginBottom="m" color="text">
                Typography
              </Text>
              <Card variant="outlined">
                <Text variant="3xl" marginBottom="s">Hero (3xl)</Text>
                <Text variant="2xl" marginBottom="s">Title (2xl)</Text>
                <Text variant="xl" marginBottom="s">Heading (xl)</Text>
                <Text variant="l" marginBottom="s">Subheading (l)</Text>
                <Text variant="m" marginBottom="s">Body (m)</Text>
                <Text variant="s" marginBottom="s">Small (s)</Text>
                <Text variant="xs">Extra Small (xs)</Text>
              </Card>
            </Box>

            {/* Buttons */}
            <Box paddingHorizontal="m" marginBottom="xl">
              <Text variant="xl" marginBottom="m" color="text">
                Buttons
              </Text>
              <Button label="Primary Button" variant="primary" onPress={() => {}} />
              <Button label="Secondary Button" variant="secondary" onPress={() => {}} />
              <Box flexDirection="row" gap="m">
                <Box flex={1}>
                  <Button label="Disabled" variant="primary" disabled />
                </Box>
                <Box flex={1}>
                  <Button label="Loading" variant="primary" loading />
                </Box>
              </Box>
            </Box>

            {/* Inputs */}
            <Box paddingHorizontal="m" marginBottom="xl">
              <Text variant="xl" marginBottom="m" color="text">
                Input Fields
              </Text>
              <Input placeholder="Default input" />
              <Input placeholder="Email input" keyboardType="email-address" />
              <Input placeholder="Password input" secureTextEntry />
              <Input
                placeholder="Error state"
                error
                errorMessage="This field is required"
              />
            </Box>

            {/* Cards */}
            <Box paddingHorizontal="m" marginBottom="xl">
              <Text variant="xl" marginBottom="m" color="text">
                Cards
              </Text>
              <Box gap="m">
                <Card variant="elevated">
                  <Text variant="l" marginBottom="xs">Elevated Card</Text>
                  <Text variant="s" color="textMuted">With shadow effect for depth</Text>
                </Card>

                <Card variant="outlined">
                  <Text variant="l" marginBottom="xs">Outlined Card</Text>
                  <Text variant="s" color="textMuted">With border for definition</Text>
                </Card>
              </Box>
            </Box>

            {/* Spacing Scale */}
            <Box paddingHorizontal="m" marginBottom="xl">
              <Text variant="xl" marginBottom="m" color="text">
                Spacing Scale
              </Text>
              <Card variant="outlined">
                <Box gap="s">
                  <Box flexDirection="row" alignItems="center">
                    <Box width={60}>
                      <Text variant="xs">none (0)</Text>
                    </Box>
                    <Box height={2} backgroundColor="phantom" width={0} />
                  </Box>
                  <Box flexDirection="row" alignItems="center">
                    <Box width={60}>
                      <Text variant="xs">xs (4)</Text>
                    </Box>
                    <Box height={2} backgroundColor="phantom" width={4} />
                  </Box>
                  <Box flexDirection="row" alignItems="center">
                    <Box width={60}>
                      <Text variant="xs">s (8)</Text>
                    </Box>
                    <Box height={2} backgroundColor="phantom" width={8} />
                  </Box>
                  <Box flexDirection="row" alignItems="center">
                    <Box width={60}>
                      <Text variant="xs">m (16)</Text>
                    </Box>
                    <Box height={2} backgroundColor="phantom" width={16} />
                  </Box>
                  <Box flexDirection="row" alignItems="center">
                    <Box width={60}>
                      <Text variant="xs">l (24)</Text>
                    </Box>
                    <Box height={2} backgroundColor="phantom" width={24} />
                  </Box>
                  <Box flexDirection="row" alignItems="center">
                    <Box width={60}>
                      <Text variant="xs">xl (32)</Text>
                    </Box>
                    <Box height={2} backgroundColor="phantom" width={32} />
                  </Box>
                </Box>
              </Card>
            </Box>

            {/* Footer */}
            <Box paddingHorizontal="m" paddingVertical="xl" alignItems="center">
              <Text variant="caption" textAlign="center">
                @kommix/alferdo
              </Text>
              <Text variant="xs" color="textMuted" marginTop="xs" textAlign="center">
                Built with @shopify/restyle
              </Text>
            </Box>

          </ScrollView>
        </SafeAreaView>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
