export const initialDocuments = [
  {
    id: 1,
    type: 'incoming',
    title: 'Заявка на оплату',
    number: '№0001',
    date: '25.08.2025',
    text: 'Описание заявки: Нужно оплатить счет за услуги на сумму 5000 руб. Подробности в прикреплённых файлы.',
    sender: 'Иванов И.И.',
    files: ['Счет_12345.pdf', 'Реквизиты.docx'],
    status: 'pending'
  },
  {
    id: 2,
    type: 'incoming',
    title: 'Заявка на отпуск',
    number: '№0002',
    date: '24.08.2025',
    text: 'Прошу предоставить отпуск с 01.09.2025 по 15.09.2025. Причина: семейные обстоятельства.',
    sender: 'Петрова А.А.',
    files: ['Заявление_отпуск.pdf'],
    status: 'pending'
  },
  {
    id: 3,
    type: 'outgoing',
    title: 'Заявка на отпуск',
    number: '№0003',
    date: '25.08.2025',
    sender: 'Сидоров В.В.',
    vacationStart: '01.09.2025',
    vacationDays: 14,
    vacationType: 'Ежегодный оплачиваемый',
    status: 'draft',
    files: []
  }
];