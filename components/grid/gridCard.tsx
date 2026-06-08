import { Image, StyleSheet, Text, View } from "react-native";

type GridProps = {
  imageUrl: string;
  title: string;
};

export default function GridCard({ imageUrl, title }: GridProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#333333",
    borderRadius: 2,
    alignItems: "center", 
    flex: 1,
  },
  image: {
    width: 50,
    height: 50,
  },
  title: {
    color: 'white',
    padding: 5,
    fontSize: 12,
    fontWeight: 'bold',
  }
});
