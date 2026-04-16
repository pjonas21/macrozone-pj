import MacroGrid from '@/src/components/MacroGrid';
import RecentMeals from '@/src/components/RecentMeals';
import { getMeals, Meal } from '@/src/storage/meals';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';
import CopyButton from '../../components/CopyButton';
import HomeHeader from '../../components/HomeHeader';
import ReminderToggle from '../../components/ReminderToggle';
import ShareButton from '../../components/ShareButton';
import { globalStyles } from '../../styles/global';

export default function HomeScreen() {

  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log('Loaded meals:', data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, [])
  );



  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>MacroZone</Text>
        <ShareButton meals={meals} />
      </View>
      <HomeHeader />
      <MacroGrid meals={meals} />
      <CopyButton meals={meals} />
      {
        Platform.OS !== 'android' && <ReminderToggle />
      }
      <RecentMeals meals={meals} onDelete={loadMeals} />

    </ScrollView>
  );
}