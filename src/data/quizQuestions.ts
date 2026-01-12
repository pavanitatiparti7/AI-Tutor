export interface QuizQuestion {
  id: string;
  patternId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  type: 'concept' | 'scenario';
}

export const quizQuestions: QuizQuestion[] = [
  // Singleton questions
  {
    id: 'singleton-1',
    patternId: 'singleton',
    question: 'What is the main purpose of the Singleton pattern?',
    options: [
      'To create multiple instances of a class',
      'To ensure only one instance of a class exists',
      'To hide the implementation details',
      'To allow subclasses to instantiate'
    ],
    correctIndex: 1,
    explanation: 'The Singleton pattern ensures that a class has only one instance and provides a global point of access to it.',
    type: 'concept'
  },
  {
    id: 'singleton-2',
    patternId: 'singleton',
    question: 'You need to manage a database connection pool where only one pool should exist throughout the application. Which pattern is most suitable?',
    options: [
      'Factory Method',
      'Builder',
      'Singleton',
      'Prototype'
    ],
    correctIndex: 2,
    explanation: 'Singleton is ideal for managing shared resources like database connection pools where only one instance should coordinate all access.',
    type: 'scenario'
  },
  
  // Factory Method questions
  {
    id: 'factory-1',
    patternId: 'factory-method',
    question: 'When should you use the Factory Method pattern?',
    options: [
      'When you know exactly which class to instantiate',
      'When object creation logic should be separated from usage',
      'When you need only one instance',
      'When you want to copy existing objects'
    ],
    correctIndex: 1,
    explanation: 'Factory Method is used when object creation logic should be decoupled from the client code, allowing subclasses to decide which class to instantiate.',
    type: 'concept'
  },
  {
    id: 'factory-2',
    patternId: 'factory-method',
    question: 'Your application needs to create different types of documents (PDF, Word, Excel) based on user selection, but the document processing logic should remain the same. Which pattern fits best?',
    options: [
      'Singleton',
      'Factory Method',
      'Observer',
      'Decorator'
    ],
    correctIndex: 1,
    explanation: 'Factory Method allows creating different document types without changing the processing logic. Each document type has its own factory.',
    type: 'scenario'
  },
  
  // Observer questions
  {
    id: 'observer-1',
    patternId: 'observer',
    question: 'What type of relationship does the Observer pattern define?',
    options: [
      'One-to-one',
      'Many-to-many',
      'One-to-many',
      'Many-to-one'
    ],
    correctIndex: 2,
    explanation: 'Observer defines a one-to-many dependency where one subject notifies multiple observers when its state changes.',
    type: 'concept'
  },
  {
    id: 'observer-2',
    patternId: 'observer',
    question: 'You\'re building a stock trading app where multiple UI components need to update whenever stock prices change. Which pattern should you use?',
    options: [
      'Strategy',
      'Observer',
      'Adapter',
      'Factory Method'
    ],
    correctIndex: 1,
    explanation: 'Observer is perfect for this scenario. The stock price service is the subject, and UI components are observers that get notified of price changes.',
    type: 'scenario'
  },
  
  // Strategy questions
  {
    id: 'strategy-1',
    patternId: 'strategy',
    question: 'What is the key benefit of the Strategy pattern?',
    options: [
      'It creates only one instance',
      'It allows switching algorithms at runtime',
      'It converts interfaces',
      'It notifies observers'
    ],
    correctIndex: 1,
    explanation: 'Strategy pattern encapsulates algorithms and makes them interchangeable, allowing behavior to be selected at runtime.',
    type: 'concept'
  },
  {
    id: 'strategy-2',
    patternId: 'strategy',
    question: 'An e-commerce site needs to support multiple payment methods (Credit Card, PayPal, Crypto) that can be switched by users. Which pattern is most appropriate?',
    options: [
      'Observer',
      'Adapter',
      'Strategy',
      'Singleton'
    ],
    correctIndex: 2,
    explanation: 'Strategy is ideal for interchangeable payment methods. Each payment type is a strategy that can be selected at runtime.',
    type: 'scenario'
  },
  
  // Adapter questions
  {
    id: 'adapter-1',
    patternId: 'adapter',
    question: 'What problem does the Adapter pattern solve?',
    options: [
      'Creating multiple instances',
      'Converting incompatible interfaces',
      'Notifying dependents',
      'Adding responsibilities dynamically'
    ],
    correctIndex: 1,
    explanation: 'Adapter converts the interface of a class into another interface that clients expect, allowing incompatible classes to work together.',
    type: 'concept'
  },
  {
    id: 'adapter-2',
    patternId: 'adapter',
    question: 'You need to integrate a third-party payment library that has a different interface than your application expects. Which pattern should you use?',
    options: [
      'Decorator',
      'Adapter',
      'Strategy',
      'Observer'
    ],
    correctIndex: 1,
    explanation: 'Adapter is the right choice for bridging incompatible interfaces between your code and third-party libraries.',
    type: 'scenario'
  },
  
  // Decorator questions
  {
    id: 'decorator-1',
    patternId: 'decorator',
    question: 'How does Decorator differ from inheritance for extending functionality?',
    options: [
      'Decorator is static, inheritance is dynamic',
      'Decorator adds behavior at compile time',
      'Decorator adds behavior dynamically at runtime',
      'There is no difference'
    ],
    correctIndex: 2,
    explanation: 'Unlike inheritance which is static, Decorator allows adding responsibilities to objects dynamically at runtime.',
    type: 'concept'
  },
  {
    id: 'decorator-2',
    patternId: 'decorator',
    question: 'A coffee shop app needs to let users add various toppings (milk, sugar, whipped cream) to their base coffee, with each topping adding to the price. Which pattern fits?',
    options: [
      'Factory Method',
      'Decorator',
      'Singleton',
      'Adapter'
    ],
    correctIndex: 1,
    explanation: 'Decorator is perfect for stacking multiple optional enhancements. Each topping wraps the coffee and adds its price.',
    type: 'scenario'
  }
];

export function getQuizQuestionsForPattern(patternId: string): QuizQuestion[] {
  return quizQuestions.filter(q => q.patternId === patternId);
}

export function getRandomQuizQuestions(count: number = 5): QuizQuestion[] {
  const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
