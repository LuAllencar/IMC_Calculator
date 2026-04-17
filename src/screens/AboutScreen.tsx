import {View,Text, TextInput, TouchableOpacity, StyleSheet} from "react-native";

export default function LoginScreen({navigation}: any){
    return(
        <View style={styles.container}>
            <View style={styles.center}>
                <Text style={styles.title}>Sobre nós</Text>
                <Text style={styles.aboutText}>
                    Este aplicativo de cálculo de IMC foi desenvolvido para ajudar as pessoas a monitorar sua saúde e bem-estar. Ele permite que os usuários insiram seu peso e altura para calcular o Índice de Massa Corporal (IMC) e fornece informações sobre a faixa de peso saudável.
                </Text>
            </View>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20
    },

    center: {
        flex: 1,
        justifyContent: "center",
    },
    title: {
        fontSize:32,
        fontWeight: "bold",
        marginBottom: 40,
        textAlign: "center",
    },

    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
    },

    button: {
        backgroundColor: "#1E88E5",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
    },

    buttonText:{
        color: "#fff",
        fontWeight: "bold",
    },

    link: {
        marginTop: 15,
        textAlign: "center",
        color: "#1E88E5",
    },

    aboutButton:{
        alignItems: "center",
        marginBottom: 20,
    },

    aboutText:{
        color: "#1d0101",
        fontSize: 14,
    },
})