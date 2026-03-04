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
  },

  // Builder questions
  {
    id: 'builder-1',
    patternId: 'builder',
    question: 'What is a key advantage of using the Builder pattern?',
    options: [
      'It ensures only one instance exists',
      'It simplifies construction of complex objects with many parameters',
      'It converts interfaces between incompatible classes',
      'It allows adding behavior dynamically'
    ],
    correctIndex: 1,
    explanation: 'Builder pattern excels at constructing complex objects with many optional parameters. It provides a fluent interface for setting properties step-by-step.',
    type: 'concept'
  },
  {
    id: 'builder-2',
    patternId: 'builder',
    question: 'You need to create a custom Computer with specific configurations: CPU, RAM, Storage, and optional GPU. Different customers want different combinations. Which pattern is best?',
    options: [
      'Prototype',
      'Builder',
      'Factory Method',
      'Singleton'
    ],
    correctIndex: 1,
    explanation: 'Builder pattern is ideal for creating objects with multiple optional properties. It provides a clean fluent interface for configuration.',
    type: 'scenario'
  },

  // Prototype questions
  {
    id: 'prototype-1',
    patternId: 'prototype',
    question: 'What is the main benefit of the Prototype pattern?',
    options: [
      'It ensures only one instance of an object',
      'It avoids expensive object creation by cloning',
      'It converts between different interfaces',
      'It simplifies object construction'
    ],
    correctIndex: 1,
    explanation: 'Prototype pattern is used when object creation is expensive. Instead of creating from scratch, existing objects are cloned to create new instances.',
    type: 'concept'
  },
  {
    id: 'prototype-2',
    patternId: 'prototype',
    question: 'Your graphics application has many Shape objects with complex initialization. Creating them from scratch is slow. How can you improve performance?',
    options: [
      'Use Singleton for all shapes',
      'Use Prototype to clone existing shapes',
      'Use Factory Method to create shapes',
      'Use Builder to construct shapes'
    ],
    correctIndex: 1,
    explanation: 'Prototype pattern allows cloning existing shape objects, which is faster than creating them from scratch, especially for complex objects.',
    type: 'scenario'
  },

  // Facade questions
  {
    id: 'facade-1',
    patternId: 'facade',
    question: 'What is the primary purpose of the Facade pattern?',
    options: [
      'To ensure only one instance exists',
      'To simplify complex subsystems with a unified interface',
      'To allow runtime algorithm switching',
      'To enable object cloning'
    ],
    correctIndex: 1,
    explanation: 'Facade provides a simplified, unified interface that hides the complexity of a subsystem, making it easier for clients to use.',
    type: 'concept'
  },
  {
    id: 'facade-2',
    patternId: 'facade',
    question: 'A computer system consists of CPU, Memory, and HardDrive classes with complex interactions. You want clients to start the computer easily. Which pattern helps?',
    options: [
      'Composite',
      'Adapter',
      'Facade',
      'Decorator'
    ],
    correctIndex: 2,
    explanation: 'Facade simplifies the complex interactions between CPU, Memory, and HardDrive by providing a unified start() method that handles all orchestration.',
    type: 'scenario'
  },

  // Composite questions
  {
    id: 'composite-1',
    patternId: 'composite',
    question: 'What problem does the Composite pattern solve?',
    options: [
      'Creating immutable objects',
      'Treating individual and composite objects uniformly in tree structures',
      'Converting incompatible interfaces',
      'Executing algorithms at different times'
    ],
    correctIndex: 1,
    explanation: 'Composite pattern allows clients to treat leaf nodes and composite nodes (containers) uniformly in hierarchical structures.',
    type: 'concept'
  },
  {
    id: 'composite-2',
    patternId: 'composite',
    question: 'You\'re building a file system explorer with files and folders (which contain files and subfolders). How can you display size for both uniformly?',
    options: [
      'Use Strategy pattern',
      'Use Decorator pattern',
      'Use Composite pattern',
      'Use State pattern'
    ],
    correctIndex: 2,
    explanation: 'Composite pattern lets you treat files and directories uniformly. Both implement the same interface, so calculating total size works for both leaf (File) and composite (Directory) nodes.',
    type: 'scenario'
  },

  // Command questions
  {
    id: 'command-1',
    patternId: 'command',
    question: 'What unique capability does the Command pattern enable?',
    options: [
      'Creating only one instance',
      'Encapsulating requests as objects and supporting undo/redo',
      'Simplifying complex subsystems',
      'Changing behavior at runtime'
    ],
    correctIndex: 1,
    explanation: 'Command pattern encapsulates requests as objects, enabling queuing, logging, and undo/redo functionality.',
    type: 'concept'
  },
  {
    id: 'command-2',
    patternId: 'command',
    question: 'A smart home app needs to support complex operations like "turn on lights, close blinds, adjust temperature" with undo capability. Which pattern is suitable?',
    options: [
      'Observer',
      'State',
      'Command',
      'Strategy'
    ],
    correctIndex: 2,
    explanation: 'Command pattern encapsulates each operation as an object, allowing them to be queued and supporting undo by maintaining command history.',
    type: 'scenario'
  },

  // State questions
  {
    id: 'state-1',
    patternId: 'state',
    question: 'When should you use the State pattern?',
    options: [
      'When object creation is expensive',
      'When behavior changes based on internal state and has large conditional logic',
      'When you need to hide complexity',
      'When you need to combine algorithms'
    ],
    correctIndex: 1,
    explanation: 'State pattern eliminates conditional statements by encapsulating state-dependent behavior in separate state classes.',
    type: 'concept'
  },
  {
    id: 'state-2',
    patternId: 'state',
    question: 'A TCP connection has states: Closed, Established, and Listening. Actions allowed differ per state (e.g., can\'t send data when closed). How to handle this cleanly?',
    options: [
      'Use many if/else statements',
      'Use Strategy pattern',
      'Use State pattern',
      'Use Singleton pattern'
    ],
    correctIndex: 2,
    explanation: 'State pattern encapsulates each TCP state with its allowed operations. The connection delegates requests to the current state object.',
    type: 'scenario'
  },

  // Template Method questions
  {
    id: 'template-1',
    patternId: 'template-method',
    question: 'What does the Template Method pattern define?',
    options: [
      'A way to create single instances',
      'The skeleton of an algorithm with steps deferred to subclasses',
      'A unified interface to complex subsystems',
      'A way to switch algorithms at runtime'
    ],
    correctIndex: 1,
    explanation: 'Template Method defines the algorithm\'s structure in a base class method, while subclasses override specific steps to customize behavior.',
    type: 'concept'
  },
  {
    id: 'template-2',
    patternId: 'template-method',
    question: 'You have data processors for CSV, JSON, and XML formats. All follow the same process: read data, parse data, display data. Parsing differs per format. Which pattern is appropriate?',
    options: [
      'Strategy',
      'Template Method',
      'Command',
      'Builder'
    ],
    correctIndex: 1,
    explanation: 'Template Method defines the common process (read→parse→display) while subclasses override the format-specific parsing step.',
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
