import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { Theme } from '../theme';
import Box from '../primitives/Box';
import Text from '../primitives/Text';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  error?: boolean;
  errorMessage?: string;
}

const Input: React.FC<InputProps> = ({
  error = false,
  errorMessage,
  ...props
}) => {
  const theme = useTheme<Theme>();

  return (
    <Box marginBottom="m">
      <Box
        borderWidth={1}
        borderColor={error ? 'error' : 'inputBorder'}
        backgroundColor="inputBackground"
        borderRadius="l"
        paddingHorizontal="20"
        height={56}
        justifyContent="center"
      >
        <TextInput
          style={{
            fontSize: 16,
            fontWeight: '400', // regular
            color: theme.colors.inputText,
            padding: 0,
            height: '100%',
          }}
          placeholderTextColor={theme.colors.inputPlaceholder}
          {...props}
        />
      </Box>
      {error && errorMessage && (
        <Box marginTop="xs">
          <Text variant="xs" color="error">
            {errorMessage}
          </Text>
        </Box>
      )}
    </Box>
  );
};

export default Input;
