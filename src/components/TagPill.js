import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TagPill({ tag }) {
  return (
    <View style={[styles.pill, { backgroundColor: tag.color || '#6b7280' }]}>
      <Text style={styles.pillText}>{tag.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 5,
  },
  pillText: {
    color: 'white',
    fontSize: 12,
  },
});