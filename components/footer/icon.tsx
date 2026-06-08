import { View, StyleSheet, Text } from "react-native";
import { ReactNode } from "react";


type IconProps = {
    icon: ReactNode;
    title: string
}

export default function Icon({icon,title}: IconProps){
    return (
        <View style={styles.container}>
            {icon}
            <Text style={styles.text}>{title}</Text>
        </View>
    )
}

const styles =  StyleSheet.create({
    container: {
        flexDirection: "column", //icon em cima e texto embaixo
        backgroundColor: '#111111',
        alignItems: "center", //centraliza o texto e o icon
        flex: 1,
    },
    text: {
        color: "white",
        fontSize: 10,
    }
})