import { FlatList, StyleSheet, Text, View } from "react-native";
import CarouselCard from "./carouselCard";
import { data } from "./data";

export default function Carousel() {
  return (
    <View>
      <View style={styles.container}>
        <Text style={styles.title}>Jump Back In</Text>
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CarouselCard imageUrl={item.imageUrl} />}
        />
      </View>
      <View style={styles.container}>
        <Text style={styles.title}>Your Shows</Text>
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CarouselCard imageUrl={item.imageUrl} />}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "column", //deixa as 2 colunas uma do lado da outra
    borderRadius: 8,
    gap: 10,
    padding: 8,
    overflow: "hidden", // para a imagem respeitar o borderRadius
    flex: 2,
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
