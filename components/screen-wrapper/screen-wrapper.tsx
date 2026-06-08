import { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";
import Footer from "../footer";
import Header from "../header/header";
import CategoryTabs from "../tabs/category-tabs";
import Grid from "../grid/grid";
import Carousel from "../carousel/Carousel";
export default function ScreenWrapper({ children }: PropsWithChildren) {
  return (
    <View style={styles.container}>
      {children}
      <Header></Header>
      <CategoryTabs></CategoryTabs>
      <Grid></Grid>
      <Carousel></Carousel>
      <View></View>
      <Footer></Footer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#111111",
  },
});
