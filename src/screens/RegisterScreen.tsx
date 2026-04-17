import {View,Text, TextInput, TouchableOpacity, StyleSheet} from "react-native";

export default function LoginScreen({navigation}: any){
    return(
        <View style={styles.container}>
            <View style={styles.center}>
                <Text style={styles.title}>IMC calculator</Text>
                <TextInput
                placeholder="Insira seu Nome"
                style={styles.input}/>

                <TextInput
                placeholder="Insira sua data de nascimento"
                style={styles.input}/>


                <TextInput
                placeholder="Insira seu E-mail"
                style={styles.input}/>

                <TextInput
                placeholder="Insira sua Senha"
                secureTextEntry
                style={styles.input} />

                <TextInput
                placeholder="Repita sua Senha"
                secureTextEntry
                style={styles.input} />

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Registrar-se</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.navigate("RecuperarSenha")}>
                    <Text style={styles.link}>
                        Esqueceu a senha? Recuperar senha
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
            style={styles.aboutButton}
            onPress={() => navigation.navigate("Sobre")}>
                <Text style={styles.aboutText}>
                    Sobre o aplicativo
                </Text>
            </TouchableOpacity>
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
        color: "#999",
        fontSize: 14,
    },
})
