import Loading from "@/Components/Loading";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ChevronLeftIcon } from "react-native-heroicons/outline";
import { HeartIcon } from "react-native-heroicons/solid";
import Animated, { FadeInDown } from "react-native-reanimated";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import MyCachedImage from '../../utils/index';


export default function RecipeDetails() {

  const router = useRouter();

  type Meal = {
    idMeal: string;
    strMeal: string;
    strArea: string;
    strCategory: string;
    strInstructions: string;
    strMealThumb: string;
    [key: string]: string | null // Cet objet peut avoir n’importe quelle clé (dont je ne connais pas les noms à l'avance de type string), et la valeur correspondante sera aussi une string
  };


  const Animation = FadeInDown
    .duration(700)
    .springify()
    .damping(12);

 
  const params = useLocalSearchParams();
  const item = params.item ? JSON.parse(params.item as string) : null; // sert à convertir la chaine JSON en objet JavaScript
  const [meal, setMeal] = useState<Meal | null>(null);
  const [isLoading, setIsLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)
  

  useEffect(() => {
    if (item?.idMeal) {
      getMealData(item.idMeal);
    }
  }, [item?.idMeal]);


  const getMealData = async (id: string) => {
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      if (response.data) {
        setMeal(response.data.meals[0]);
        setIsLoading(false);
      }
      
    } catch (error) { 
      console.log((error as Error).message);
    }
  }
  
  const IngredientsIndexes = (meal: Meal) => {
    if (!meal) return [];
    let indexes = [];

    for (let i = 1; i <= 20; i++) {
      if (meal[`strIngredient${i}`]) {
        indexes.push(i);
      }
    }

    return indexes;
  }

  return (
    <ScrollView
      style={{ backgroundColor: "white" }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 30 }}
    >
      {/* Recipe Image */}
      <MyCachedImage 
        uri={item.strMealThumb}
        // sharedTransitionTag={item.strMeal}
        style={{
          width: wp(100),
          height: hp(45),
        }}
      />

      {/* Back Button and Favorite Icon  */}
      <View style={styles.containerIcon}>
        {/* Back Button */}
        <View style={styles.iconLeft}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeftIcon
              size={hp(3.5)}
              color="#f64e32"
              strokeWidth={4.5}
            />
          </TouchableOpacity>
        </View>

        {/* Favorite Button */}
        <View style={styles.iconRight}>
          <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)}>
            <HeartIcon
              size={hp(3.5)}
              color={isFavorite ? "#f64e32" : "gray"}
              // strokeWidth={4.5} //, n'a  aucun effet dans solid
            />
          </TouchableOpacity>
        </View>
      </View>
      {/* Meal Description */}
      {isLoading ? ( 
        <Loading size="large" style={{ marginTop: 16 }} />
      ) : (
        <View style={styles.containerDescriptionMeal}>
          {/* Meal Name */}
          <Animated.View 
            entering={
              FadeInDown
                .delay(200)
                .duration(700)
                .springify()
                .damping(12)
            }
            style={styles.containerMealName}
          >
            <Text style={styles.mealName}>
              {meal?.strMeal}
            </Text>

            <Text style={styles.mealArea}>
              {meal?.strArea}
            </Text>
          </Animated.View>
          {/* Ingredients */}
          <Animated.View entering={Animation.delay(300)} style={{ padding: 16 }}>
            <Text style={styles.titleIngredients}>Ingredients</Text>
            <View style={{  marginLeft: 12 }}> 
              {meal && IngredientsIndexes(meal).map((currentValue) => (
                <View key={currentValue}  style={{ marginBottom: 8, flexDirection: "row"}}> 
                  <View style={ styles.circleIngredient }> 
                  </View>
                  <View style={{ flexDirection: "row" }}>
                    <Text style={ styles.strIngredient }>{meal?.[`strIngredient${currentValue}`]}</Text>
                    <Text style={ styles.strMeasure }>{meal?.[`strMeasure${currentValue}`]}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Instructions */}

          <Animated.View entering={Animation.delay(400)} style={styles.containerInstructions}>
            <Text style={styles.titleInstructions}>Instructions</Text>
            <Text style={styles.instructionsText}>{meal?.strInstructions}</Text>
          </Animated.View>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  containerIcon: {
    width: "100%",
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: hp(5.5), 
  },
  iconLeft: {
    padding: 8, 
    borderRadius: 999, // rounded-full
    backgroundColor: "white",
    marginLeft: 20, 
  },
  iconRight: {
    padding: 8,
    borderRadius: 999,
    backgroundColor: "white",
    marginRight: 20, 
  },
  containerDescriptionMeal: {
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    paddingTop: hp(3),
    paddingHorizontal: 16, 
    backgroundColor: "white", 
    marginTop: -46, // enlever 46 de l'espace en haut
  },
  containerMealName: {
    paddingHorizontal: 16, 
  },
  mealName: {
    fontSize: hp(3), 
    marginBottom: 8,
    fontWeight: "bold",       
    color: "#404040",         
  },
  mealArea: {
    fontSize: hp(3), 
    marginBottom: 8,
    color: "#737373",
    fontWeight: "500",       // font-medium
  },
  titleIngredients: {
    fontSize: hp(2.5), 
    fontWeight: "bold", 
    color: "#404040",   
    marginBottom: 16,
  },
  circleIngredient: {
    backgroundColor: "#f64e32",
    marginRight: 16,
    borderRadius: 100,
    height: hp(1.5),
    width: hp(1.5),
    marginTop: 4
  },
  strIngredient: {
    marginRight: 8,
    fontSize: hp(1.7),
    fontWeight: "500",
    color: "#262626"
  },
  strMeasure: {
    fontSize: hp(1.7),
    color: "#404040",
    fontWeight: "800"
  },
  containerInstructions: {
    padding: 16
  },
  titleInstructions: {
    marginBottom: 16,
    fontWeight: "bold",
    color: "#404040",
    fontSize: hp(2.5),
  },
  instructionsText: {
    fontSize: hp(1.7),
    color: "#404040",
  }
});



