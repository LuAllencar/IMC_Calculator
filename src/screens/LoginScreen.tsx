import {View,Text, TextInput, TouchableOpacity, StyleSheet, Alert} from "react-native";
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginScreen({navigation}: any){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Erro', 'Preencha e-mail e senha.');
            return;
        }
        const success = await login(email, password);
        if (success) {
            Alert.alert('Sucesso', 'Login realizado com sucesso!');
            // Navigation will automatically switch to DrawerRoutes due to user state change
        } else {
            Alert.alert('Erro', 'Credenciais inválidas.');
        }
    };

    return(
        <View style={styles.container}>
            <View style={styles.center}>
                <Text style={styles.title}>IMC Calculator</Text>
                <TextInput
                placeholder="E-mail"
                style={styles.input}
                value={email}
                onChangeText={setEmail}/>

                <TextInput
                placeholder="Senha"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={setPassword} />

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Entrar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.navigate("Cadastro")}>
                    <Text style={styles.link}>
                        Não possui uma conta? criar conta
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
