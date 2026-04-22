import {View,Text, TextInput, TouchableOpacity, StyleSheet, Alert} from "react-native";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function RegisterScreen({navigation}: any){
    const [name, setName] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [repeatPassword, setRepeatPassword] = useState('');
    const { register } = useAuth();

    const handleRegister = async () => {
        Alert.alert('Debug', 'Button pressed');
        if (!name || !birthDate || !email || !password || !repeatPassword) {
            Alert.alert('Erro', 'Preencha todos os campos.');
            return;
        }
        if (password !== repeatPassword) {
            Alert.alert('Erro', 'As senhas não coincidem.');
            return;
        }
        console.log('Input values:', { name, birthDate, email, password, repeatPassword });
        const success = await register({ name, birthDate, email, password });
        console.log('Register result:', success);
        if (success) {
            Alert.alert('Sucesso', 'Usuário registrado com sucesso!');
            console.log('Navigating to Login');
            navigation.navigate('Login');
        } else {
            Alert.alert('Erro', 'E-mail já cadastrado ou erro no registro.');
        }
    };

    return(
        <View style={styles.container}>
            <View style={styles.center}>
                <Text style={styles.title}>IMC calculator</Text>
                <TextInput
                placeholder="Insira seu Nome"
                style={styles.input}
                value={name}
                onChangeText={setName}/>

                <TextInput
                placeholder="Insira sua data de nascimento"
                style={styles.input}
                value={birthDate}
                onChangeText={setBirthDate}/>


                <TextInput
                placeholder="Insira seu E-mail"
                style={styles.input}
                value={email}
                onChangeText={setEmail}/>

                <TextInput
                placeholder="Insira sua Senha"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={setPassword} />

                <TextInput
                placeholder="Repita sua Senha"
                secureTextEntry
                style={styles.input}
                value={repeatPassword}
                onChangeText={setRepeatPassword} />

                <TouchableOpacity style={styles.button} onPress={handleRegister}>
                    <Text style={styles.buttonText}>Registrar-se</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.navigate("Esqueci Senha")}>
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
