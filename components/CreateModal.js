import React, { useState, useEffect } from 'react';
import { View, Text, Modal, Pressable, ScrollView, TextInput, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from '../styles/styles';

const CreateModal = ({ selectedDoc, visible, onClose, onCreate, onUpdate, outboxDocuments }) => {
  const [formData, setFormData] = useState({
    title: 'Заявка на отпуск',
    number: '',
    date: new Date().toLocaleDateString(),
    sender: '',
    vacationStart: '',
    vacationDays: '',
    vacationType: ''
  });

  useEffect(() => {
    if (selectedDoc) {
      // Редактирование существующего документа
      setFormData({
        title: selectedDoc.title || 'Заявка на отпуск',
        number: selectedDoc.number || '',
        date: selectedDoc.date || new Date().toLocaleDateString(),
        sender: selectedDoc.sender || '',
        vacationStart: selectedDoc.vacationStart || '',
        vacationDays: selectedDoc.vacationDays?.toString() || '',
        vacationType: selectedDoc.vacationType || ''
      });
    } else {
      // Создание нового документа
      const nextNumber = outboxDocuments.length + 1;
      setFormData({
        title: 'Заявка на отпуск',
        number: `№${String(nextNumber).padStart(4, '0')}`,
        date: new Date().toLocaleDateString(),
        sender: '',
        vacationStart: '',
        vacationDays: '',
        vacationType: ''
      });
    }
  }, [selectedDoc, outboxDocuments.length]);

  const handleSubmit = () => {
    if (!formData.sender || !formData.vacationStart || !formData.vacationDays || !formData.vacationType) {
      Alert.alert('Ошибка', 'Заполните все обязательные поля');
      return;
    }

    if (selectedDoc) {
      onUpdate({ ...selectedDoc, ...formData });
      Alert.alert('Успех', 'Документ обновлен!');
    } else {
      onCreate(formData);
      Alert.alert('Успех', 'Черновик сохранен!');
    }
    
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>
            {selectedDoc ? 'Редактирование заявки' : 'Новая заявка на отпуск'}
          </Text>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <Icon name="close" size={28} color="#000" />
          </Pressable>
        </View>
        
        <ScrollView style={styles.modalContent}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Название документа</Text>
            <View style={styles.inputContainer}>
              <Icon name="description" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.title}
                onChangeText={(text) => setFormData(prev => ({ ...prev, title: text }))}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Номер документа</Text>
            <View style={styles.inputContainer}>
              <Icon name="tag" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.number}
                onChangeText={(text) => setFormData(prev => ({ ...prev, number: text }))}
                placeholder="№000X"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Дата создания</Text>
            <View style={styles.inputContainer}>
              <Icon name="event" size={20} color="#ea4a4aff" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.date}
                onChangeText={(text) => setFormData(prev => ({ ...prev, date: text }))}
                placeholder="ДД.ММ.ГГГГ"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Отправитель *</Text>
            <View style={styles.inputContainer}>
              <Icon name="person" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.sender}
                onChangeText={(text) => setFormData(prev => ({ ...prev, sender: text }))}
                placeholder="ФИО"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Дата начала отпуска *</Text>
            <View style={styles.inputContainer}>
              <Icon name="calendar-today" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.vacationStart}
                onChangeText={(text) => setFormData(prev => ({ ...prev, vacationStart: text }))}
                placeholder="ДД.ММ.ГГГГ"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Количество дней *</Text>
            <View style={styles.inputContainer}>
              <Icon name="event-available" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.vacationDays}
                onChangeText={(text) => setFormData(prev => ({ ...prev, vacationDays: text }))}
                placeholder="14"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Вид отпуска *</Text>
            <View style={styles.inputContainer}>
              <Icon name="beach-access" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.vacationType}
                onChangeText={(text) => setFormData(prev => ({ ...prev, vacationType: text }))}
                placeholder="Ежегодный оплачиваемый"
              />
            </View>
          </View>
        </ScrollView>

        <View style={styles.modalActions}>
          <Pressable style={[styles.actionButton, styles.cancelButton]} onPress={onClose}>
            <Text style={styles.actionButtonText}>Отмена</Text>
          </Pressable>
          <Pressable style={[styles.actionButton, styles.saveButton]} onPress={handleSubmit}>
            <Icon name="save" size={20} color="white" />
            <Text style={styles.actionButtonText}>
              {selectedDoc ? 'Обновить' : 'Сохранить'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default CreateModal;