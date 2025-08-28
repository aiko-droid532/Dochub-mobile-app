import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from '../styles/styles';

const OutboxScreen = ({ outboxDocuments, onSelectDocument, onAddDocument }) => {
  const getStatusText = (status) => {
    switch (status) {
      case 'draft': return 'Черновик';
      case 'sent': return 'Отправлено';
      default: return status;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft': return '#95a5a6';
      case 'sent': return '#3498db';
      default: return '#95a5a6';
    }
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Исходящие документы</Text>
      <TouchableOpacity style={styles.addButton} onPress={onAddDocument}>
        <Icon name="add" size={24} color="white" />
        <Text style={styles.addButtonText}>Добавить</Text>
      </TouchableOpacity>
      
      <FlatList
        data={outboxDocuments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => onSelectDocument(item)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.title} {item.number}</Text>
              <Text style={styles.cardDate}>{item.date}</Text>
            </View>
            <Text style={styles.cardSubtitle}>От: {item.sender}</Text>
            <View style={[styles.statusBadge, {backgroundColor: getStatusColor(item.status)}]}>
              <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default OutboxScreen;