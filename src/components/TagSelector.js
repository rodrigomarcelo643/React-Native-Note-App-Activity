import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import TagPill from './TagPill';

export default function TagSelector({ 
  tags = [], 
  selectedTags = [], 
  onToggleTag = () => {}
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tags:</Text>
      <View style={styles.tagsContainer}>
        {tags.map(tag => (
          <TouchableOpacity
            key={tag.id}
            onPress={() => onToggleTag(tag.id)}
          >
            <TagPill 
              tag={tag} 
              style={selectedTags.includes(tag.id) ? styles.selectedTag : null}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    color: '#555',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  selectedTag: {
    opacity: 0.7,
    borderWidth: 1,
    borderColor: '#000',
  },
});