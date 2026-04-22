import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";
import { useRoute } from '@react-navigation/native';

function calcularIMC(peso: number, altura: number): number {
    if (altura <= 0) return 0;
    return peso / (altura * altura);
}

function getIMCCategory(imc: number): string {
    if (imc < 18.5) return "Abaixo do peso";
    if (imc < 25) return "Peso normal";
    if (imc < 30) return "Sobrepeso";
    if (imc < 35) return "Obesidade grau 1";
    if (imc < 40) return "Obesidade grau 2";
    return "Obesidade grau 3";
}

export default function IMCScreen({ navigation }: any) {
    const route = useRoute();
    const { objective }: any = route.params || {};
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');
    const [imc, setImc] = useState<number | null>(null);
    const [category, setCategory] = useState('');

    const handleCalculate = () => {
        const p = parseFloat(peso);
        const a = parseFloat(altura) / 100; // altura em metros
        if (isNaN(p) || isNaN(a) || p <= 0 || a <= 0) {
            Alert.alert('Erro', 'Insira valores válidos para peso e altura.');
            return;
        }
        const calculatedImc = calcularIMC(p, a);
        const cat = getIMCCategory(calculatedImc);
        setImc(calculatedImc);
        setCategory(cat);
        // Navigate to recommendations after calculation
        setTimeout(() => {
            navigation.navigate('Recomendacao', { objective, imc: calculatedImc, category: cat });
        }, 2000); // Show result for 2 seconds
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calculadora de IMC</Text>
            {objective && <Text style={styles.objectiveText}>Objetivo: {objective.replace('_', ' ')}</Text>}
            <TextInput
                style={styles.input}
                placeholder="Peso (kg)"
                keyboardType="numeric"
                value={peso}
                onChangeText={setPeso}
            />
            <TextInput
                style={styles.input}
                placeholder="Altura (cm)"
                keyboardType="numeric"
                value={altura}
                onChangeText={setAltura}
            />
            <TouchableOpacity style={styles.button} onPress={handleCalculate}>
                <Text style={styles.buttonText}>Calcular IMC</Text>
            </TouchableOpacity>
            {imc !== null && (
                <View style={styles.resultContainer}>
                    <Text style={styles.resultText}>Seu IMC: {imc.toFixed(2)}</Text>
                    <Text style={styles.categoryText}>Categoria: {category}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 10,
        textAlign: "center",
        color: '#333',
    },
    objectiveText: {
        fontSize: 18,
        textAlign: "center",
        marginBottom: 20,
        color: '#4CAF50',
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    button: {
        backgroundColor: "#4CAF50",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
    resultContainer: {
        marginTop: 30,
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    resultText: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#333',
        marginBottom: 10,
    },
    categoryText: {
        fontSize: 16,
        textAlign: 'center',
        color: '#666',
    },
});