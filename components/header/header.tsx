import FontAwesome from "@expo/vector-icons/FontAwesome";
import Octicons from "@expo/vector-icons/Octicons";
import { StyleSheet, Text, View } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Good Morning</Text>
      <View style={styles.icon}>
        <FontAwesome name="bell-o" size={24} color="white" />
        <FontAwesome name="clock-o" size={24} color="white" />
        <Octicons name="gear" size={24} color="white" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
    margin: 10,
    justifyContent: 'space-between'
  },
  icon: {
    gap: 10,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  text: {
    color: "white",
    fontSize: 20,
    fontWeight: 'bold'
  },
});
