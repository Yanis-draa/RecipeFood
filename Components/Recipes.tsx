import MasonryList from '@react-native-seoul/masonry-list';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Category, MealSummary } from '../types/types';
import Loading from './Loading';
import RecipesCard from './RecipesCard';

type RecipesProps = {
  meals: MealSummary[];
  categories: Category[];
};

export default function Recipes({ meals, categories }: RecipesProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titleContainer}>{meals.length} Recipes</Text>
      <View style={styles.test}>
        {
          categories.length == 0 || meals.length == 0 ? (
            <Loading size="large" style={{ marginTop: 80 }} />
          ) : (

            <MasonryList 
              data={meals}
              keyExtractor={(item) => item.idMeal}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              renderItem={({ item, i }) => (
                <RecipesCard index={i} router={router} item={item as MealSummary} />
              )}
            />
          )
        }
      </View>
      
    </View>
    
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  test: {
    flex: 1,
  },
  titleContainer: {
    fontSize: hp(2.5),
    fontWeight: '600', // équivalent à font-semibold
    color: '#52525b',   // équivalent de text-neutral-600
    marginBottom: hp(2.1)
  }

})