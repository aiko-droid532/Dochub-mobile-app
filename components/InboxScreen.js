import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { styles } from '../styles/styles';

const InboxScreen = ({ inboxDocuments, onSelectDocument }) => {
  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'На рассмотрении';
      case 'approved': return 'Согласовано';
      case 'rejected': return 'Отклонено';
      default: return status;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#FFA500';
      case 'approved': return '#27ae60';
      case 'rejected': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Входящие документы</Text>
      <FlatList
        data={inboxDocuments}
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

export default InboxScreen;