import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useSupabase } from '../context/SupabaseContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import TagPill from '../components/TagPill';

export default function NoteDetailScreen() {
  const supabase = useSupabase();
  const navigation = useNavigation();
  const route = useRoute();
  
  const [note, setNote] = useState(route.params.note || null);
  const [isLoading, setIsLoading] = useState(!route.params.note);

  useEffect(() => {
    if (!route.params.note && route.params.noteId) {
      fetchNote();
    }
  }, [route.params.noteId]);

  async function fetchNote() {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('notes')
      .select('*, note_tags(*, tags(*))')
      .eq('id', route.params.noteId)
      .single();

    if (!error) {
      setNote({
        ...data,
        tags: data.note_tags?.map(nt => nt.tags) || [],
      });
    }
    setIsLoading(false);
  }

  async function toggleArchive() {
    await supabase
      .from('notes')
      .update({ is_archived: !note.is_archived })
      .eq('id', note.id);
      
    if (route.params?.onGoBack) {
      route.params.onGoBack();
    }
    navigation.goBack();
  }

  async function handleDelete() {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await supabase.from('notes').delete().eq('id', note.id);
            if (route.params?.onGoBack) {
              route.params.onGoBack();
            }
            navigation.goBack();
          },
        },
      ]
    );
  }

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!note) {
    return (
      <View style={styles.container}>
        <Text>Note not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{note.title}</Text>
      
      {note.content ? (
        <Text style={styles.content}>{note.content}</Text>
      ) : null}
      
      {note.tags && note.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {note.tags.map(tag => (
            <TagPill key={tag.id} tag={tag} />
          ))}
        </View>
      )}
      
      <Text style={styles.meta}>
        Created: {new Date(note.created_at).toLocaleString()}
      </Text>
      <Text style={styles.meta}>
        Updated: {new Date(note.updated_at).toLocaleString()}
      </Text>
      
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => navigation.navigate('NoteForm', { 
            noteId: note.id,
            onGoBack: route.params?.onGoBack
          })}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.archiveButton]}
          onPress={toggleArchive}
        >
          <Text style={styles.buttonText}>
            {note.is_archived ? 'Unarchive' : 'Archive'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={handleDelete}
        >
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, padding: 20 
},
  title: { 
  fontSize: 22,
  fontWeight: 'bold', 
  marginBottom: 15 
},
  content: { 
    fontSize: 16, 
    lineHeight: 24, 
    marginBottom: 20 
},
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  meta: {
     color: '#666', 
     marginBottom: 5 
},
  actions: {
    marginTop: 30, 
    gap: 10
},
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
},
  buttonText: { 
    color: 'white', 
    fontWeight: 'bold' 
},
  editButton: {
     backgroundColor: '#FFC107'
 },
  archiveButton: {
     backgroundColor: '#2196F3' 
},
  deleteButton: {
    backgroundColor: '#F44336'
 },
});