import { Image, StyleSheet, Text, View } from "react-native";

type CarouselProps = {
    imageUrl: string;
}

export default function CarouselGrid({imageUrl, }: CarouselProps) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: imageUrl }} style={styles.image}/>
        </View>
    )
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1111",
    borderRadius: 2,
    alignItems: "center", 
    width: 130,
    overflow: "hidden", 
    flex: 1,
  },
  image: {
    width: 120,
    height: 120,
  }
})