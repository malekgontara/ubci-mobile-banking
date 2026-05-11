// 📁 src/components/ui/RadioGroup.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
  value: string;
  onChange: (value: string) => void;
  options: string[];
};

export default function RadioGroup({ value, onChange, options }: Props) {
  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          style={[styles.option, value === option && styles.selected]}
          onPress={() => onChange(option)}
        >
          <View style={[styles.circle, value === option && styles.circleSelected]} />
          <Text style={styles.label}>{option}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    marginBottom: 10,
  },
  circle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#126b4a',
    marginRight: 8,
  },
  circleSelected: {
    backgroundColor: '#126b4a',
  },
  selected: {},
  label: {
    color: '#126b4a',
    fontWeight: '500',
  },
});
