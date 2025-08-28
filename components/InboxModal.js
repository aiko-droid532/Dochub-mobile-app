import React from 'react';
import { View, Text, Modal, Pressable, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from '../styles/styles';

const InboxModal = ({ selectedDoc, visible, onClose, onApprove, onReject, onDeleteFile, onDownloadFile }) => {
  if (!selectedDoc) return null;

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
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>{selectedDoc.title} {selectedDoc.number}</Text>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <Icon name="close" size={28} color="#000" />
          </Pressable>
        </View>
        
        <ScrollView style={styles.modalContent}>
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Icon name="event" size={20} color="#666" />
              <Text style={styles.infoLabel}>Дата: {selectedDoc.date}</Text>
            </View>
            <View style={styles.infoRow}>
              <Icon name="person" size={20} color="#666" />
              <Text style={styles.infoLabel}>Отправитель: {selectedDoc.sender}</Text>
            </View>
            <View style={styles.infoRow}>
              <Icon name="info" size={20} color="#666" />
              <Text style={[styles.infoLabel, {color: getStatusColor(selectedDoc.status)}]}>
                Статус: {getStatusText(selectedDoc.status)}
              </Text>
            </View>
          </View>

          {selectedDoc.text && (
            <View style={styles.textSection}>
              <Text style={styles.sectionTitle}>Текст заявки</Text>
              <Text style={styles.modalText}>{selectedDoc.text}</Text>
            </View>
          )}

          {selectedDoc.files && selectedDoc.files.length > 0 && (
            <View style={styles.filesSection}>
              <Text style={styles.sectionTitle}>Файлы</Text>
              {selectedDoc.files.map((file, index) => (
                <View key={index} style={styles.fileItem}>
                  <Icon name="description" size={20} color="#3498db" />
                  <Text style={styles.fileText}>{file}</Text>
                  <View style={styles.fileActions}>
                    <Pressable onPress={() => onDownloadFile(file)} style={styles.fileAction}>
                      <Icon name="file-download" size={20} color="#27ae60" />
                    </Pressable>
                    <Pressable onPress={() => onDeleteFile(selectedDoc.id, file)} style={styles.fileAction}>
                      <Icon name="delete" size={20} color="#e74c3c" />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        {selectedDoc.status === 'pending' && (
          <View style={styles.modalActions}>
            <Pressable style={[styles.actionButton, styles.approveButton]} onPress={onApprove}>
              <Icon name="check" size={20} color="white" />
              <Text style={styles.actionButtonText}>Согласовать</Text>
            </Pressable>
            <Pressable style={[styles.actionButton, styles.rejectButton]} onPress={onReject}>
              <Icon name="close" size={20} color="white" />
              <Text style={styles.actionButtonText}>Отклонить</Text>
            </Pressable>
          </View>
        )}
      </View>
    </Modal>
  );
};

export default InboxModal;