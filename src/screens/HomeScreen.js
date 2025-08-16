import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useSupabase } from '../context/SupabaseContext';
import NoteItem from '../components/NoteItem';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const supabase = useSupabase();
  const navigation = useNavigation();
  const [notes, setNotes] = useState([]);
  const [filterTag, setFilterTag] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, [filterTag]);

  async function fetchNotes() {
    setIsLoading(true);
    try {
      let query = supabase
        .from('notes')
        .select('*, note_tags(*, tags(*))')
        .eq('is_archived', false)
        .order('created_at', { ascending: false });

      if (filterTag) {
        query = query.contains('note_tags', [{ tag_id: filterTag }]);
      }

      const { data, error } = await query;

      if (error) throw error;

      const transformedNotes = data.map(note => ({
        ...note,
        tags: (note.note_tags || []).map(nt => nt.tags).filter(Boolean) || [],
      }));

      setNotes(transformedNotes);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleAddNote = () => {
    navigation.navigate('NoteForm', { 
      onGoBack: fetchNotes 
    });
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading notes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Notes</Text>
        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Tags')}
          >
            <Text>🏷️ Tags</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Archived')}
          >
            <Text>📦 Archived</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NoteItem 
            note={item} 
            onPress={() => navigation.navigate('NoteDetail', { 
              noteId: item.id,
              onGoBack: fetchNotes
            })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No notes yet. Create one!</Text>
        }
      />

      <TouchableOpacity 
        style={styles.addButton}
        onPress={handleAddNote}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 15,
    backgroundColor: '#f5f5f5'
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold',
    color: '#333'
  },
  actions: { 
    flexDirection: 'row', 
    gap: 10 
  },
  actionButton: { 
    padding: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 6
  },
  emptyText: { 
    textAlign: 'center', 
    marginTop: 20, 
    color: '#888',
    fontSize: 16
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#4CAF50',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  addButtonText: { 
    color: 'white', 
    fontSize: 24,
    lineHeight: 28
  },
});