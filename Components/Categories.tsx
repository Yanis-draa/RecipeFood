import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Category } from '../types/types';

type CategoriesProps = {
  categories: Category[];
  activeCategory: string;
  handleChangeCategory: (category: string) => void;
};

export default function Categories({
  categories,
  activeCategory,
  handleChangeCategory
}: CategoriesProps) {
 
  // console.log("Props categories:", categories)
  return (
    
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
      >
        {/* la méthode map permet de transformer un tableau en un nouveau tableau, en appliquant une fonction à chaque élément. */}
        {/* {categoryData.map((category, index) => { */}
        {categories.map((category, index) => {
          let isActive = category.strCategory ==  activeCategory
          let activeButtonStyle = isActive ? { backgroundColor: '#f64e32' } : { backgroundColor: '#0000001A' };

          return (
            <TouchableOpacity
              key={index}
              style={styles.categoryButton}
              onPress={() => handleChangeCategory(category.strCategory)}
            >
              <View style={[styles.containerCategory, activeButtonStyle]}>
                <Image
                  source={{
                    uri: category.strCategoryThumb
                  }}
                  style={styles.imageCategory}
                />

              </View>
              <Text
                style={styles.textCategory}
              >
                {category.strCategory}
              </Text>

            </TouchableOpacity>
          )
        })}
        

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
    scrollView: {
      // paddingHorizontal: 15,
    },
    categoryButton: {
      marginRight: hp(1.5),
      alignItems: "center",
      marginBottom: hp(2.2)
    },
    containerCategory: {
      borderRadius: hp(1.5),
      padding: 6
    },
    imageCategory: {
      width: hp(6),
      height: hp(6),
      borderRadius: hp(5)
    },
    textCategory: {
      color: '#1f2937',
      fontSize: hp(1.6),
      marginTop: hp(0.5)
    }

})