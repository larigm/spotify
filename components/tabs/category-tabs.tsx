import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CategoryTabs() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.touchable}>
        <Text style={styles.text}>Music</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.touchable}>
        <Text style={styles.text}>Podcasts & Shows</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.touchable}>
        <Text style={styles.text}>Audiobooks</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    padding: 5,
    margin: 2,
    justifyContent: "flex-start",
  },
  touchable: {
    backgroundColor: "#222222",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  text: {
    color: "white",
    fontSize: 16,
  },
});
