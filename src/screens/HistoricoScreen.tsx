import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

interface HistoryEntry {
    objective: string;
    imc: number;
    category: string;
    recommendations: string[];
    date: string;
}

export default function HistoricoScreen() {
    const [history, setHistory] = useState<HistoryEntry[]>([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const storedHistory = await AsyncStorage.getItem('history');
            if (storedHistory) {
                setHistory(JSON.parse(storedHistory));
            }
        } catch (error) {
            console.error('Error loading history:', error);
        }
    };

    const clearHistory = async () => {
        try {
            await AsyncStorage.removeItem('history');
            setHistory([]);
        } catch (error) {
            console.error('Error clearing history:', error);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR');
    };

    const getObjectiveLabel = (key: string) => {
        const labels: { [key: string]: string } = {
            ganhar_massa: 'Ganhar Massa Magra',
            perder_peso: 'Perder Peso',
            manter_peso: 'Manter Peso',
            melhorar_condicao: 'Melhorar Condição Física'
        };
        return labels[key] || key;
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Histórico de Cálculos</Text>
            {history.length === 0 ? (
                <Text style={styles.emptyText}>Nenhum cálculo salvo ainda.</Text>
            ) : (
                <>
                    {history.map((entry, index) => (
                        <View key={index} style={styles.entryContainer}>
                            <Text style={styles.entryTitle}>
                                {getObjectiveLabel(entry.objective)} - {formatDate(entry.date)}
                            </Text>
                            <Text style={styles.imcText}>IMC: {entry.imc.toFixed(2)} - {entry.category}</Text>
                            <Text style={styles.recommendationsTitle}>Recomendações:</Text>
                            {entry.recommendations.map((rec, recIndex) => (
                                <Text key={recIndex} style={styles.recommendation}>• {rec}</Text>
                            ))}
                        </View>
                    ))}
                    <TouchableOpacity style={styles.clearButton} onPress={clearHistory}>
                        <Text style={styles.clearButtonText}>Limpar Histórico</Text>
                    </TouchableOpacity>
                </>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#333',
    },
    emptyText: {
        fontSize: 18,
        textAlign: 'center',
        color: '#666',
        marginTop: 50,
    },
    entryContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    entryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    imcText: {
        fontSize: 16,
        color: '#666',
        marginBottom: 10,
    },
    recommendationsTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    recommendation: {
        fontSize: 14,
        color: '#555',
        marginBottom: 3,
        lineHeight: 20,
    },
    clearButton: {
        backgroundColor: '#f44336',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    clearButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});