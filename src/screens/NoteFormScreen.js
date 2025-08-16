import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useSupabase } from '../context/SupabaseContext';
import TagSelector from '../components/TagSelector';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function NoteFormScreen() {
  const supabase = useSupabase();
  const navigation = useNavigation();
  const route = useRoute();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [tags, setTags] = useState([]);

  useEffect(() => {
    fetchTags();
    if (route.params?.noteId) {
      fetchNote();
    }
  }, [route.params?.noteId]);

  async function fetchTags() {
    const { data, error } = await supabase
      .from('tags')
      .select('*')
      .order('name', { ascending: true });

    if (!error) {
      setTags(data);
    }
  }

  async function fetchNote() {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('notes')
      .select('*, note_tags(*, tags(*))')
      .eq('id', route.params.noteId)
      .single();

    if (!error) {
      setTitle(data.title);
      setContent(data.content || '');
      setSelectedTags(data.note_tags?.map(nt => nt.tag_id) || []);
    }
    setIsLoading(false);
  }

  async function handleSubmit() {
    if (!title.trim()) return;

    setIsLoading(true);
    const payload = {
      title: title.trim(),
      content: content.trim() || null,
      updated_at: new Date().toISOString(),
    };

    try {
      if (route.params?.noteId) {
        // Update note
        await supabase.from('notes').update(payload).eq('id', route.params.noteId);
        await updateNoteTags(route.params.noteId);
      } else {
        // Create new note
        const { data, error } = await supabase
          .from('notes')
          .insert([payload])
          .select()
          .single();

        if (error) throw error;
        await updateNoteTags(data.id);
      }
      
      if (route.params?.onGoBack) {
        route.params.onGoBack();
      }
      navigation.goBack();
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function updateNoteTags(noteId) {
    // First delete all existing tags for this note
    await supabase.from('note_tags').delete().eq('note_id', noteId);
    
    // Then add the new ones if any
    if (selectedTags.length > 0) {
      const tagRelations = selectedTags.map(tagId => ({
        note_id: noteId,
        tag_id: tagId,
      }));
      await supabase.from('note_tags').insert(tagRelations);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, styles.contentInput]}
        placeholder="Content"
        value={content}
        onChangeText={setContent}
        multiline
      />
      
      <TagSelector
        tags={tags}
        selectedTags={selectedTags}
        onToggleTag={(tagId) => {
          setSelectedTags(prev => 
            prev.includes(tagId) 
              ? prev.filter(id => id !== tagId) 
              : [...prev, tagId]
          );
        }}
      />
      
      <TouchableOpacity 
        style={styles.submitButton} 
        onPress={handleSubmit}
        disabled={isLoading}
      >
        <Text style={styles.submitButtonText}>
          {route.params?.noteId ? 'Update Note' : 'Create Note'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  contentInput: {
    height: 150,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});