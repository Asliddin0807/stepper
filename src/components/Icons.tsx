// import { View, Text } from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

type Props = {
  name: string;
  color: string;
  size: number;
};

export const Icons = ({ name, color, size }: Props) => {
  return <Ionicons name={name} color={color} size={size} />;
};
