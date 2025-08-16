import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import TagPill from './TagPill';

export default function NoteItem({ 
  note = {}, 
  onPress = () => {},
  extraActions = []
}) {
  const {
    id = '',
    title = 'Untitled Note',
    content = '',
    is_archived = false,
    created_at = new Date().toISOString(),
    updated_at = new Date().toISOString(),
    tags = []
  } = note;

  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPress}>
        <Text style={is_archived ? styles.archivedTitle : styles.noteTitle}>
          {title}
        </Text>
        
        {content ? (
          <Text style={styles.noteContent} numberOfLines={2}>
            {content}
          </Text>
        ) : null}
        
        {Array.isArray(tags) && tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {tags.filter(tag => tag?.id).map(tag => (
              <TagPill key={tag.id} tag={tag} />
            ))}
          </View>
        )}
        
        <Text style={styles.metaText}>
          {is_archived ? '📦 Archived' : '📝 Active'}
        </Text>
        <Text style={styles.dateText}>
          Updated: {new Date(updated_at).toLocaleString()}
        </Text>
      </TouchableOpacity>

      {extraActions.length > 0 && (
        <View style={styles.actions}>
          {extraActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionButton, { backgroundColor: action.color || '#2196F3' }]}
              onPress={action.onPress}
            >
              <Text style={styles.actionText}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  noteTitle: { 
    fontSize: 16, 
    fontWeight: 'bold',
    color: '#333'
  },
  archivedTitle: {
    fontSize: 16,
    textDecorationLine: 'line-through',
    color: '#888',
  },
  noteContent: { 
    fontSize: 14, 
    color: '#555', 
    marginTop: 4,
    lineHeight: 20
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 5,
  },
  metaText: { 
    fontSize: 13, 
    color: '#888', 
    marginTop: 6,
    marginBottom: 2
  },
  dateText: { 
    fontSize: 12, 
    color: '#aaa', 
    marginTop: 2 
  },
  actions: { 
    flexDirection: 'row', 
    marginTop: 10,
    gap: 5
  },
  actionButton: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
  },
  actionText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 14
  },
});