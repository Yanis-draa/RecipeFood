import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import Animated from "react-native-reanimated";

type MyCachedImageProps = {
  uri: string;
  [key: string]: any;
};

const MyCachedImage = (props: MyCachedImageProps) => {
  // const [cachedSource, setCachedSource] = useState(null);
  const [cachedSource, setCachedSource] = useState<{ uri: string } | null>(null);

  const { uri } = props;
 
  useEffect(() => {
    getCachedImage();
  }, []);
  
  const getCachedImage = async () => {
    try {
      const cachedImageData = await AsyncStorage.getItem(uri);
      if (cachedImageData) {
        setCachedSource({ uri: cachedImageData });
      } else {
        const response = await fetch(uri);
        const imageBlob = await response.blob();
        const base64Data = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.readAsDataURL(imageBlob);
          reader.onloadend = () => { 
            resolve(reader.result as string);
          };
        });
        await AsyncStorage.setItem(uri, base64Data);
        setCachedSource({ uri: base64Data });
      }
    } catch (error) {
      console.error("Error caching image:", error);
      setCachedSource({ uri });
    }
  };
  

  return cachedSource ? <Animated.Image source={cachedSource} {...props} /> : null;

};

export default MyCachedImage;