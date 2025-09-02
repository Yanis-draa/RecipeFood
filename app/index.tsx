import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import { useRef } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const animation = useRef(null);
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Image de fond */}
      <Image source={require('../assets/images/background.png')} style={styles.backgroundImage} />

      {/* Animation centrée */}
      <View style={styles.animationContainer}>
        <LottieView
          ref={animation}
          autoPlay
          loop //cette attribut est par défaut
          style={styles.lottie}
          source={require('../assets/lottie/food-logo.json')}
        />
      </View>

      {/* Texte */}
      <View style={styles.textContainer}> 
        <Text style={styles.title}>Food Cafe</Text>
        <Text style={styles.subtitle}>Explore some delicious Food</Text>
      </View>

      <View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            router.push('/Home'); // Redirection vers la page d'accueil
          }}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f44336',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundImage: {
    position: 'absolute',
    width: wp(100),
    height: hp(100),
  },
  animationContainer: {
    height: hp(43),
    justifyContent: 'center',
  },
  lottie: {
    width: wp(83),
    height: hp(83),
  },
  // Styles pour le texte
  textContainer: {
    alignItems: 'center',
    marginBottom: 42,
  },
  title: {
    color: '#fff',
    fontSize: hp(5),
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 8
  },
  subtitle: {
    color: '#fff',
    fontSize: hp(2.5),
    fontWeight: '500',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#fff',
    paddingVertical: hp(1.5),
    paddingHorizontal: hp(5),
    borderRadius: hp(1.5),
  },
  buttonText: {
    color: '#f64e32',
    fontSize: hp(2.2),
    fontWeight: 'medium',
  }
});
