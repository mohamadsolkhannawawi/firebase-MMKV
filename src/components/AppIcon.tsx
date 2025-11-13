import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AccessibilityProps } from 'react-native';

type Props = {
  name: string;
  size?: number;
  color?: string;
} & AccessibilityProps;

const AppIcon: React.FC<Props> = ({
  name,
  size = 20,
  color = '#000',
  accessibilityLabel,
}) => {
  return (
    <Ionicons
      name={name}
      size={size}
      color={color}
      accessibilityLabel={accessibilityLabel ?? name}
      accessible
    />
  );
};

export default AppIcon;
