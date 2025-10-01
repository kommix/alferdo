import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, ActivityIndicator } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { Theme } from '../theme';
import Text from '../primitives/Text';
import Box from '../primitives/Box';

export interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  label: string;
  variant?: keyof Theme['buttonVariants'];
  loading?: boolean;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  loading = false,
  fullWidth = false,
  disabled,
  ...props
}) => {
  const theme = useTheme<Theme>();
  const variantStyle = theme.buttonVariants[variant];

  const textColor = variant === 'primary' ? 'buttonPrimaryText' : 'buttonSecondaryText';

  return (
    <Box marginBottom="m">
      <TouchableOpacity
        disabled={disabled || loading}
        activeOpacity={0.7}
        {...props}
      >
        <Box
          backgroundColor={variantStyle.backgroundColor as any}
          paddingVertical={variantStyle.paddingVertical as any}
          paddingHorizontal={variantStyle.paddingHorizontal as any}
          borderRadius={variantStyle.borderRadius as any}
          alignItems="center"
          justifyContent="center"
          opacity={disabled ? 0.5 : 1}
          width={fullWidth ? '100%' : undefined}
          flexDirection="row"
        >
        {loading ? (
          <ActivityIndicator color={theme.colors[textColor]} />
        ) : (
          <Text
            color={textColor}
            fontSize={16}
            fontWeight="600"  // semibold
            lineHeight={20}
          >
            {label}
          </Text>
        )}
        </Box>
      </TouchableOpacity>
    </Box>
  );
};

export default Button;
