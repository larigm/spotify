import { StyleSheet, View } from "react-native";
import GridCard from "./gridCard";

export default function Grid() {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <GridCard
          imageUrl="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84e913f0317b78a75653c17e22"
          title="Liked Songs"
        ></GridCard>
        <GridCard
          imageUrl="https://i.scdn.co/image/ab67616d0000b273719683dadb742c14a81be63d"
          title="Special"
        ></GridCard>
      </View>
      <View style={styles.row}>
        <GridCard
          imageUrl="https://imgix.bustle.com/uploads/image/2018/8/29/58541f2a-0176-4080-9b62-e596888448c0-2c82344c220731a2bba69194eb4edfe3c414715c?w=414&h=414&fit=crop&crop=faces&dpr=2"
          title="Productive Morning"
        ></GridCard>
        <GridCard
          imageUrl="https://i.scdn.co/image/ab6765630000ba8af4c6e09777541743fbf3066f"
          title="Call Her Daddy"
        ></GridCard>
      </View>
      <View style={styles.row}>
        <GridCard
          imageUrl="https://i.scdn.co/image/ab6765630000ba8a565f08d18a774b4cef8a4f79"
          title="Armchair Expert"
        ></GridCard>
        <GridCard
          imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdFXLA2YouOyXvumgoHYggo1OkXBpNSw0Qzg&s"
          title="Harry's House"
        ></GridCard>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "column", //deixa as 2 colunas uma do lado da outra
    borderRadius: 8,
    gap: 5,
    padding: 5,
    overflow: "hidden", // para a imagem respeitar o borderRadius
    flex: 2,
  },
  row: {
    flexDirection: "row", //deixaz do lado do outro
    alignItems: "center",
    gap: 10,
  },
  image: {
    width: 70,
    height: 70,
  },
});
