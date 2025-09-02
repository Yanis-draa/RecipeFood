import Categories from '@/Components/Categories';
import Recipes from '@/Components/Recipes';
import { Category, MealSummary } from '@/types/types';
import { Ionicons } from '@expo/vector-icons';
import axios from "axios";
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, View } from "react-native";
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Beef");
  const [categories, setCategories] = useState<Category[]>([]);
  // const [meals, setMeals] = useState([]);
  const [meals, setMeals] = useState<MealSummary[]>([]);

  useEffect(() => {
    getCategories();
    getRecipes();
  }, []);

  const handleChangeCategory = (category: string) => {
    getRecipes(category);
    setActiveCategory(category);
    setMeals([]);
  };

  

  const getCategories = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
       
      );
      if (response.data) {
        setCategories(response.data.categories);
        // console.log(response.data);
        // console.log(response.data.categories);
        
        // const allCategories = response.data.categories.map(item => item.strCategory);

        // console.log(allCategories); 
      }
    } catch (error) {
      // console.log(error.message);
   
      console.log((error as Error).message);
    }
  };

  
  const getRecipes = async (category = "Beef") => {
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
      );
      if (response && response.data) {
        setMeals(response.data.meals);
      }
    } catch (error) {
      // console.log(error.message);
       console.log((error as Error).message);
    }
  };

  

  return (
    <SafeAreaView style={styles.container}>
      {/* <ScrollView
        showsVerticalScrollIndicator={false}
      > */}
        <View style={styles.header}>
          <Ionicons name="options-outline" size={hp(4)} color="gray" />
          <Image style={styles.avatar} source={require('../../assets/images/avatar.jpg')} />
        </View>
          {/* Headlines */}
        <View>
          <View>
            <Text style={styles.headline}>Fast & Delicious</Text>
          </View>
          {/* <Text style={styles.headline}>Fast & Delicious</Text> */}
          <Text style={[styles.headline, { fontWeight: '900' }]} >
              Food You <Text style={{ color: '#f64e32' }}>Love</Text>
          </Text>

        </View>
          {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={hp(2.5)} color={'gray'} />
          <TextInput 
            placeholder='Search Your Favorite Food'
            placeholderTextColor={"gray"}
            style={styles.headerInput}
          />
        </View>
          
        
          {/* Categories */}
        <View>
          {categories.length > 0 && (
            <Categories
              categories={categories}
              activeCategory={activeCategory}
              handleChangeCategory={handleChangeCategory}
            />
          )}
        </View>
        {/* Recipes Meal */}
        <View style={{ flex: 1 }}>
          <Recipes meals={meals} categories={categories} />
        </View>

      {/* </ScrollView> */}
      

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: hp(2)
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp(2.5)
  },
  avatar: {
    width: hp(5),       
    height: hp(5),
    resizeMode: "cover",
    borderRadius: hp(5)
  },
  headline: {
    fontSize: hp(3.5),
    fontWeight: 'bold',          
    color: '#1f2937', 
  },
  searchBar: {  
    marginTop: hp(3.2),
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: hp(1.5),
    alignItems: "center",
    gap: 10,
    marginBottom: hp(2.7),
    borderColor: "black",
    borderWidth: 1,
  },
  headerInput: {
    fontSize: hp(1.7),
    letterSpacing: 1
  }
    
})