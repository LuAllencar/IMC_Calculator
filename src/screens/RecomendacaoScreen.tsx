import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';

export default function Recomendacao({ navigation }: any) {
    const route = useRoute();
    const { objective, imc, category }: any = route.params || {};

    const objectiveLabels = {
        'ganhar_massa': 'Ganhar Massa Magra',
        'perder_peso': 'Perder Peso',
        'manter_peso': 'Manter Peso',
        'melhorar_condicao': 'Melhorar Condição Física'
    };

    const getRecommendations = (obj: string, cat: string) => {
        let baseRecs = [];
        switch (obj) {
            case 'ganhar_massa':
                baseRecs = [
                    'Aumente a ingestão calórica com foco em proteínas.',
                    'Pratique exercícios de musculação.',
                    'Consuma carboidratos complexos e gorduras saudáveis.',
                    'Descanse adequadamente para recuperação muscular.'
                ];
                break;
            case 'perder_peso':
                baseRecs = [
                    'Reduza a ingestão calórica diária.',
                    'Aumente a atividade física aeróbica.',
                    'Controle as porções e evite alimentos processados.',
                    'Monitore o progresso semanalmente.'
                ];
                break;
            case 'manter_peso':
                baseRecs = [
                    'Mantenha uma dieta equilibrada.',
                    'Pratique atividade física regular.',
                    'Monitore o peso periodicamente.',
                    'Beba bastante água e durma bem.'
                ];
                break;
            case 'melhorar_condicao':
                baseRecs = [
                    'Inclua exercícios cardiovasculares.',
                    'Trabalhe força e flexibilidade.',
                    'Adote hábitos alimentares saudáveis.',
                    'Considere avaliação médica antes de intensificar.'
                ];
                break;
            default:
                baseRecs = ['Consulte um profissional.'];
        }
        // Adjustments based on category
        let adjustments: string[] = [];
        switch (cat) {
            case 'Abaixo do peso':
                if (obj === 'perder_peso') {
                    adjustments = ['Cuidado: perder peso pode não ser recomendado. Considere ganhar massa.'];
                } else if (obj === 'ganhar_massa') {
                    adjustments = ['Excelente escolha! Foque em ganho calórico saudável.'];
                }
                break;
            case 'Peso normal':
                adjustments = ['Continue com hábitos saudáveis.'];
                break;
            case 'Sobrepeso':
                if (obj === 'perder_peso') {
                    adjustments = ['Priorize perda gradual e sustentável.'];
                }
                break;
            case 'Obesidade grau 1':
            case 'Obesidade grau 2':
            case 'Obesidade grau 3':
                if (obj === 'perder_peso') {
                    adjustments = ['Busque acompanhamento médico especializado.'];
                }
                break;
        }
        return [...baseRecs, ...adjustments];
    };

    const recommendations = getRecommendations(objective, category);

    const saveToHistory = async () => {
        console.log('Saving to history...');
        try {
            const historyItem = {
                imc,
                category,
                objective,
                date: new Date().toISOString(),
                recommendations
            };
            const existingHistory = await AsyncStorage.getItem('history');
            const history = existingHistory ? JSON.parse(existingHistory) : [];
            history.push(historyItem);
            await AsyncStorage.setItem('history', JSON.stringify(history));
            console.log('Saved successfully');
            Alert.alert('Sucesso', 'Salvo no histórico!');
            setTimeout(() => {
                console.log('Navigating to Home');
                navigation.navigate('Home');
            }, 1000);
        } catch (error) {
            console.log('Error saving:', error);
            Alert.alert('Erro', 'Falha ao salvar no histórico.');
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Recomendações</Text>
            <Text style={styles.imcText}>Seu IMC: {imc?.toFixed(2)} - {category}</Text>
            <Text style={styles.objectiveText}>Objetivo: {objectiveLabels[objective as keyof typeof objectiveLabels] || objective}</Text>
            <Text style={styles.subtitle}>Dicas baseadas no seu objetivo e categoria:</Text>
            {recommendations.map((rec, index) => (
                <Text key={index} style={styles.recommendation}>• {rec}</Text>
            ))}
            <TouchableOpacity style={styles.button} onPress={saveToHistory}>
                <Text style={styles.buttonText}>Salvar no Histórico</Text>
            </TouchableOpacity>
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
    imcText: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 20,
        color: '#666',
    },
    objectiveText: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 10,
        color: '#666',
    },
    subtitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    recommendation: {
        fontSize: 16,
        marginBottom: 10,
        lineHeight: 24,
        color: '#555',
    },
    button: {
        backgroundColor: '#4CAF50',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});