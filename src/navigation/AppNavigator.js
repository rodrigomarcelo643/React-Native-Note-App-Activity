import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import NoteFormScreen from '../screens/NoteFormScreen';
import NoteDetailScreen from '../screens/NoteDetailScreen';
import TagsScreen from '../screens/TagsScreen';
import ArchivedScreen from '../screens/ArchivedScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'My Notes' }} />
        <Stack.Screen name="NoteForm" component={NoteFormScreen} options={{ title: 'Note' }} />
        <Stack.Screen name="NoteDetail" component={NoteDetailScreen} options={{ title: 'Note Details' }} />
        <Stack.Screen name="Tags" component={TagsScreen} options={{ title: 'Manage Tags' }} />
        <Stack.Screen name="Archived" component={ArchivedScreen} options={{ title: 'Archived Notes' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}