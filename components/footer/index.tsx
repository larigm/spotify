import FontAwesome from "@expo/vector-icons/FontAwesome";
import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from "react-native";
import Icon from "./icon";

export default function Footer() {
  return (
    <View style={styles.container}>
      <Icon
        title="Home"
        icon={<FontAwesome name="home" size={24} color="white" />}
      />
      <Icon 
        title="Search"
        icon={<FontAwesome name="search" size={24} color="white" />}
      />
      <Icon
        title="Library"
        icon={<Ionicons name="library-outline" size={24} color="white" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    backgroundColor: "#111111",
    flexDirection: "row", //icons um do lado do outro
    alignItems: "center", //linha no centro da pagina
    justifyContent: "space-evenly", //espaços iguais
  },
  icon: {
    color:"white",
  }
});
