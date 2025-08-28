import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Alert, StatusBar } from 'react-native';

// Импорты компонентов
import Logo from './components/Logo';
import InboxScreen from './components/InboxScreen';
import OutboxScreen from './components/OutboxScreen';
import InboxModal from './components/InboxModal';
import ViewModal from './components/ViewModal';
import CreateModal from './components/CreateModal';

// Импорт данных
import { initialDocuments } from './data/documents';

export default function App() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [inboxModalVisible, setInboxModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);

  // Фильтрация документов
  const inboxDocuments = documents.filter(doc => doc.type === 'incoming');
  const outboxDocuments = documents.filter(doc => doc.type === 'outgoing');

  // Функции для работы с документами
  const updateDocumentStatus = (id, status) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === id ? { ...doc, status } : doc
    ));
  };

  const deleteFile = (docId, fileName) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === docId 
        ? { ...doc, files: doc.files.filter(file => file !== fileName) }
        : doc
    ));
    Alert.alert('Успех', 'Файл удален!');
  };

  const downloadFile = async (fileName) => {
    Alert.alert('Скачивание', `Файл "${fileName}" будет скачан`);
  };

  const createDocument = (newDocData) => {
    const newDoc = {
      id: Math.max(...documents.map(d => d.id), 0) + 1,
      type: 'outgoing',
      status: 'draft',
      files: [],
      ...newDocData
    };
    setDocuments(prev => [...prev, newDoc]);
  };

  const updateDocument = (updatedDoc) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === updatedDoc.id ? updatedDoc : doc
    ));
  };

  const sendDocument = (id) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === id ? { ...doc, status: 'sent' } : doc
    ));
    setViewModalVisible(false);
    Alert.alert('Успех', 'Документ отправлен!');
  };

  // Обработчики
  const handleSelectInboxDocument = (doc) => {
    setSelectedDoc(doc);
    setInboxModalVisible(true);
  };

  const handleSelectOutboxDocument = (doc) => {
    setSelectedDoc(doc);
    setViewModalVisible(true);
  };

  const handleAddDocument = () => {
    setSelectedDoc(null);
    setCreateModalVisible(true);
  };

  const handleApprove = () => {
    if (selectedDoc) {
      updateDocumentStatus(selectedDoc.id, 'approved');
      setInboxModalVisible(false);
      Alert.alert('Успех', 'Документ согласован!');
    }
  };

  const handleReject = () => {
    if (selectedDoc) {
      updateDocumentStatus(selectedDoc.id, 'rejected');
      setInboxModalVisible(false);
      Alert.alert('Успех', 'Документ отклонен!');
    }
  };

  // Навигация
  const Tab = createBottomTabNavigator();

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#4d2c8bff" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerTitle: () => <Logo />,
            headerTitleAlign: 'center',
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Входящие') {
                iconName = focused ? 'inbox' : 'inbox';
              } else if (route.name === 'Исходящие') {
                iconName = focused ? 'send' : 'send';
              }
              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#3498db',
            tabBarInactiveTintColor: 'gray',
            tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
            headerStyle: { backgroundColor: '#7e4e95ff' },
            headerTintColor: '#969820ff',
            tabBarStyle: { backgroundColor: '#4b2a5aff' }
          })}
        >
          <Tab.Screen name="Входящие">
            {() => (
              <InboxScreen 
                inboxDocuments={inboxDocuments}
                onSelectDocument={handleSelectInboxDocument}
              />
            )}
          </Tab.Screen>
          <Tab.Screen name="Исходящие">
            {() => (
              <OutboxScreen 
                outboxDocuments={outboxDocuments}
                onSelectDocument={handleSelectOutboxDocument}
                onAddDocument={handleAddDocument}
              />
            )}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>

      <InboxModal
        selectedDoc={selectedDoc}
        visible={inboxModalVisible}
        onClose={() => setInboxModalVisible(false)}
        onApprove={handleApprove}
        onReject={handleReject}
        onDeleteFile={deleteFile}
        onDownloadFile={downloadFile}
      />

      <ViewModal
        selectedDoc={selectedDoc}
        visible={viewModalVisible}
        onClose={() => setViewModalVisible(false)}
        onSend={() => sendDocument(selectedDoc.id)}
        onDeleteFile={deleteFile}
        onDownloadFile={downloadFile}
      />

      <CreateModal
        selectedDoc={selectedDoc}
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        onCreate={createDocument}
        onUpdate={updateDocument}
        outboxDocuments={outboxDocuments}
      />
    </>
  );
}