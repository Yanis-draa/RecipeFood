import { MealSummary } from "@/types/types";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from "react-native-responsive-screen";

type RecipesCardProps = {
  index: number;
  router: ReturnType<typeof useRouter>;
  item: MealSummary;
};

export default function RecipesCard({ index, router, item }: RecipesCardProps) {
  let isEven = index % 2 == 0;
  return (
    <View>
      <Pressable
        style={[
          styles.buttonPresse,
          { paddingRight: isEven ? 8 : 0 }
        ]}
        // onPress={() => router.push('/recipes/RecipeDetails')}
        onPress={() => 
          router.push({
            pathname: '/recipes/RecipeDetails',
            params: { item: JSON.stringify(item) }   // envoie l’objet item qui est converti en chaîne JSON
          })
        }
      >
        <Image
          source={{ uri: item.strMealThumb }}
          style={[styles.imageBtn, { height: index % 3 == 0 ? hp(25) : hp(35) }]}
        />

        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.9)"]}
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: hp(20),
            borderBottomLeftRadius: 35,
            borderBottomRightRadius: 35,
          }}
          start={[0.5, 0]}
          end={[0.5, 1]}
        />
        {/* Dans les strings, la méthode slice() sert à extraire une sous-chaîne sans modifier la chaîne originale. */}
        <Text style={styles.textBtn}>
          {item.strMeal.length > 20
            ? item.strMeal.slice(0, 20) + "..."
            : item.strMeal}

        </Text>
        

      </Pressable>
     
    </View>
  )
}
const styles = StyleSheet.create({
  buttonPresse: {
    width: "100%",
    marginBottom: 16,        
  },
  imageBtn: {
    width: "100%",
    borderRadius: 35,
  },
  textBtn: {
    fontSize: hp(2.2),
    color: '#fff', 
    fontWeight: '600',  // font-semibold
    position: 'absolute',     
    bottom: 28,              
    left: 16,    
    maxWidth: '80%',
  }

})