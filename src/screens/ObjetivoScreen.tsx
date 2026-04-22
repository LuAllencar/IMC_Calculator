import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const objectives = [
    { key: 'ganhar_massa', label: 'Ganhar Massa Magra', description: 'Aumentar músculo e força' },
    { key: 'perder_peso', label: 'Perder Peso', description: 'Reduzir gordura corporal' },
    { key: 'manter_peso', label: 'Manter Peso', description: 'Preservar o peso atual' },
    { key: 'melhorar_condicao', label: 'Melhorar Condição Física', description: 'Aumentar resistência e saúde geral' },
];

export default function Objetivo({ navigation }: any) {
    const handleObjectiveSelect = (objective: string) => {
        navigation.navigate('IMC Calculator', { objective });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Escolha seu Objetivo</Text>
            <Text style={styles.subtitle}>Selecione o que você deseja alcançar:</Text>
            {objectives.map((obj) => (
                <TouchableOpacity
                    key={obj.key}
                    style={styles.objectiveButton}
                    onPress={() => handleObjectiveSelect(obj.key)}
                >
                    <Text style={styles.objectiveTitle}>{obj.label}</Text>
                    <Text style={styles.objectiveDescription}>{obj.description}</Text>
                </TouchableOpacity>
            ))}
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
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
        color: '#333',
    },
    subtitle: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 30,
        color: '#666',
    },
    objectiveButton: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    objectiveTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    objectiveDescription: {
        fontSize: 16,
        color: '#666',
    },
});