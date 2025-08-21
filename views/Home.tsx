import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
 
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
 
export default function Home() {
 
  const navigation = useNavigation();
 
  return(
    <View style={styles.view}>
      <Text style={styles.title}> Aplicativo de seila, fodasse</Text>
      
    </View>
  );
}
 
const styles = StyleSheet.create ({
    view:{
        backgroundColor: '#7bd5ffff'
    },
    title:{
        fontSize: 30,
        textAlign: 'center'
    }
});
 