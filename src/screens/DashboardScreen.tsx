import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useAuth } from '../contexts/AuthContext';
import { useState, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

interface HistoryEntry {
    objective: string;
    imc: number;
    category: string;
    recommendations: string[];
    date: string;
}

export default function DashboardScreen() {
    const { user } = useAuth();
    const [history, setHistory] = useState<HistoryEntry[]>([]);
    const [stats, setStats] = useState({
        totalCalculations: 0,
        lastImc: null as number | null,
        averageImc: 0,
        mostCommonObjective: '',
    });

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const storedHistory = await AsyncStorage.getItem('history');
            if (storedHistory) {
                const hist: HistoryEntry[] = JSON.parse(storedHistory);
                setHistory(hist);

                // Calculate stats
                const total = hist.length;
                const last = hist.length > 0 ? hist[hist.length - 1].imc : null;
                const average = hist.length > 0 ? hist.reduce((sum, h) => sum + h.imc, 0) / hist.length : 0;
                const objectives = hist.map(h => h.objective);
                const mostCommon = objectives.length > 0 ? objectives.sort((a,b) =>
                    objectives.filter(v => v===a).length - objectives.filter(v => v===b).length
                ).pop() || '' : '';

                setStats({
                    totalCalculations: total,
                    lastImc: last,
                    averageImc: average,
                    mostCommonObjective: mostCommon,
                });
            }
        } catch (error) {
            console.error('Error loading history:', error);
        }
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
            <Text style={styles.title}>Dashboard</Text>
            <Text style={styles.welcome}>Olá, {user?.name || 'Usuário'}!</Text>

            <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{stats.totalCalculations}</Text>
                    <Text style={styles.statLabel}>Cálculos Totais</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{stats.lastImc ? stats.lastImc.toFixed(1) : '--'}</Text>
                    <Text style={styles.statLabel}>Último IMC</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{stats.averageImc.toFixed(1)}</Text>
                    <Text style={styles.statLabel}>IMC Médio</Text>
                </View>
            </View>

            <View style={styles.objectiveCard}>
                <Text style={styles.objectiveTitle}>Objetivo Mais Comum</Text>
                <Text style={styles.objectiveText}>
                    {stats.mostCommonObjective ? getObjectiveLabel(stats.mostCommonObjective) : 'Nenhum ainda'}
                </Text>
            </View>

            <Text style={styles.recentTitle}>Cálculos Recentes</Text>
            {history.slice(-3).reverse().map((entry, index) => (
                <View key={index} style={styles.recentCard}>
                    <Text style={styles.recentDate}>{new Date(entry.date).toLocaleDateString('pt-BR')}</Text>
                    <Text style={styles.recentImc}>IMC: {entry.imc.toFixed(2)} - {entry.category}</Text>
                    <Text style={styles.recentObjective}>Objetivo: {getObjectiveLabel(entry.objective)}</Text>
                </View>
            ))}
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
        marginBottom: 10,
        color: '#333',
    },
    welcome: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 30,
        color: '#666',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        marginHorizontal: 5,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statNumber: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
    },
    objectiveCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    objectiveTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    objectiveText: {
        fontSize: 16,
        color: '#666',
    },
    recentTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    recentCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    recentDate: {
        fontSize: 14,
        color: '#999',
        marginBottom: 5,
    },
    recentImc: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 3,
    },
    recentObjective: {
        fontSize: 14,
        color: '#666',
    },
});