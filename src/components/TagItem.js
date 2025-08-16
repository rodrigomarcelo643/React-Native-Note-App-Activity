import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

const TagItem = ({ 
  tag, 
  isSelected = false, 
  onPress = () => {},
  showCheckmark = true,
  removable = false,
  onRemove = () => {}
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        { backgroundColor: tag.color || '#6b7280' },
        isSelected && styles.selected
      ]}
    >
      <Text style={styles.text}>{tag.name}</Text>
      
      {isSelected && showCheckmark && (
        <View style={styles.checkmarkContainer}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
      )}
      
      {removable && (
        <TouchableOpacity 
          style={styles.removeButton}
          onPress={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          <Text style={styles.removeText}>×</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
    minHeight: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  selected: {
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  text: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  checkmarkContainer: {
    marginLeft: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  removeButton: {
    marginLeft: 6,
    paddingHorizontal: 4,
  },
  removeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TagItem;