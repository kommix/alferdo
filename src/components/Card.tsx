import React from 'react';
import { useTheme } from '@shopify/restyle';
import { Theme } from '../theme';
import Box from '../primitives/Box';
import { BoxProps } from '@shopify/restyle';

export interface CardProps extends Omit<BoxProps<Theme>, 'variant'> {
  variant?: keyof Theme['cardVariants'];
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
  variant = 'elevated',
  children,
  ...props
}) => {
  const theme = useTheme<Theme>();
  const variantStyle = theme.cardVariants[variant] as any;

  return (
    <Box {...variantStyle} {...props}>
      {children}
    </Box>
  );
};

export default Card;
