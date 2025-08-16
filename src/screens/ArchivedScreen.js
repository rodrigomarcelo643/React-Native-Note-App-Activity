import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useSupabase } from '../context/SupabaseContext';
import NoteItem from '../components/NoteItem';
import { useNavigation } from '@react-navigation/native';

export default function ArchivedScreen() {
  const supabase = useSupabase();
  const navigation = useNavigation();
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*, note_tags(*, tags(*))')
        .eq('is_archived', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      console.log("notes data", data);
      const transformedNotes = data.map(note => ({
        ...note,
        tags: note.note_tags?.map(nt => nt.tags) || [],
      }));

      setNotes(transformedNotes);
    } catch (error) {
      console.error('Error fetching archived notes:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function unarchiveNote(id) {
    await supabase
      .from('notes')
      .update({ is_archived: false })
      .eq('id', id);
    fetchNotes();
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading archived notes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Archived Notes</Text>
      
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
            extraActions={[
              {
                label: 'Unarchive',
                onPress: () => unarchiveNote(item.id),
                color: '#2196F3',
              },
            ]}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No archived notes</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#888' },
});