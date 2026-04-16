import { Link } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { globalStyles } from '../../styles/global';

export default function MealsScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>All Meals</Text>
      <View style={{ height: 20 }} />
      <Link href="/add-meal" style={{ fontSize: 18, color: '#007bff' }}>
        Add Meal
      </Link>
    </ScrollView>
  );
}