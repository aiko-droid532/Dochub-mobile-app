import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: { 
    flex: 1, 
    backgroundColor: '#dadeefff',
    padding: 16
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f436bff',
    marginBottom: 20,
    textAlign: 'center'
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#eeefc6ff',
    marginLeft: 8,
  },
  listContent: { 
    paddingBottom: 20 
  },
  card: {
    backgroundColor: '#fff',
    marginVertical: 8,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row', 
    justifyContent: 'space-between',
    marginBottom: 12,
    alignItems: 'flex-start'
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: 'bold',
    flex: 1,
    marginRight: 12,
    color: '#2c3e50'
  },
  cardSubtitle: { 
    color: '#7f8c8d',
    fontSize: 16,
    marginBottom: 8
  },
  cardDate: { 
    color: '#95a5a6', 
    fontSize: 14,
    fontWeight: '500'
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginTop: 8,
  },
  statusText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#cbcea6ff'
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
    backgroundColor: '#3c4085ff',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    flex: 1,
    color: '#fff',
    textAlign: 'center',
  },
  closeButton: {
    padding: 8
  },
  modalContent: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f4f1e6ff',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
    gap: 16,
    backgroundColor: '#fff',
  },
  infoSection: {
    marginBottom: 24,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12
  },
  textSection: {
    marginBottom: 24,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  filesSection: {
    marginBottom: 24,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1f5444ff',
  },
  infoLabel: {
    fontSize: 16,
    color: '#34495e',
    fontWeight: '500'
  },
  modalText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#572457ff',
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
    gap: 12
  },
  fileText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
    flex: 1,
  },
  fileActions: {
    flexDirection: 'row',
    gap: 15,
  },
  fileAction: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 16
  },
  approveButton: { 
    backgroundColor: '#27ae60',
  },
  rejectButton: { 
    backgroundColor: '#e74c3c',
  },
  cancelButton: { 
    backgroundColor: '#95a5a6',
  },
  sendButton: { 
    backgroundColor: '#3498db',
  },
  saveButton: {
    backgroundColor: '#27ae60',
  },
  inputGroup: {
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
  },
  label: { 
    fontWeight: 'bold', 
    marginBottom: 8,
    fontSize: 16,
    color: '#2c3e50'
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  inputIcon: {
    marginRight: 10,
    color: '#305f7eff',
  },
  input: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: '#1d3a7aff',
  },
});