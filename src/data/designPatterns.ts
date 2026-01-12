export type PatternCategory = 'Creational' | 'Structural' | 'Behavioral';

export interface DesignPattern {
  id: string;
  name: string;
  category: PatternCategory;
  description: string;
  whenToUse: string[];
  whenNotToUse: string[];
  keywords: string[];
  umlDiagram: string;
  javaCode: string;
  codeExplanation: string;
  alternatives: string[];
}

export const designPatterns: DesignPattern[] = [
  {
    id: 'singleton',
    name: 'Singleton',
    category: 'Creational',
    description: 'Ensures a class has only one instance and provides a global point of access to it. This pattern is useful when exactly one object is needed to coordinate actions across the system.',
    whenToUse: [
      'When exactly one instance of a class is required',
      'When you need controlled access to a shared resource',
      'For logging, configuration, or database connection management',
      'When lazy initialization is needed'
    ],
    whenNotToUse: [
      'When multiple instances might be needed in the future',
      'In heavily multi-threaded applications without proper synchronization',
      'When it makes unit testing difficult',
      'When it hides dependencies and makes code harder to understand'
    ],
    keywords: ['single instance', 'global access', 'one object', 'shared resource', 'configuration', 'logging', 'database connection'],
    umlDiagram: `classDiagram
    class Singleton {
        -static instance: Singleton
        -Singleton()
        +static getInstance(): Singleton
        +businessLogic()
    }
    note for Singleton "Only one instance\\ncan exist"`,
    javaCode: `public class Singleton {
    // Private static instance
    private static Singleton instance;
    
    // Private constructor prevents instantiation
    private Singleton() {
        // Initialization code
    }
    
    // Thread-safe lazy initialization
    public static synchronized Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
    
    public void businessLogic() {
        System.out.println("Executing business logic...");
    }
}

// Usage
public class Main {
    public static void main(String[] args) {
        Singleton singleton = Singleton.getInstance();
        singleton.businessLogic();
    }
}`,
    codeExplanation: 'The Singleton pattern uses a private constructor to prevent direct instantiation. The static getInstance() method creates the instance lazily on first call and returns the same instance for all subsequent calls. The synchronized keyword ensures thread safety.',
    alternatives: ['Factory Method', 'Dependency Injection']
  },
  {
    id: 'factory-method',
    name: 'Factory Method',
    category: 'Creational',
    description: 'Defines an interface for creating an object, but lets subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses.',
    whenToUse: [
      'When you don\'t know beforehand the exact types of objects you need',
      'When you want to provide a way to extend internal components',
      'When you want to save system resources by reusing existing objects',
      'When object creation logic should be separated from usage'
    ],
    whenNotToUse: [
      'When there\'s only one type of product',
      'When the creation logic is simple and unlikely to change',
      'When adding new product types is very rare'
    ],
    keywords: ['create object', 'hide creation', 'defer instantiation', 'subclass decides', 'product types', 'object factory'],
    umlDiagram: `classDiagram
    class Creator {
        <<abstract>>
        +factoryMethod(): Product
        +someOperation()
    }
    class ConcreteCreatorA {
        +factoryMethod(): Product
    }
    class ConcreteCreatorB {
        +factoryMethod(): Product
    }
    class Product {
        <<interface>>
        +operation()
    }
    class ConcreteProductA {
        +operation()
    }
    class ConcreteProductB {
        +operation()
    }
    Creator <|-- ConcreteCreatorA
    Creator <|-- ConcreteCreatorB
    Product <|.. ConcreteProductA
    Product <|.. ConcreteProductB
    ConcreteCreatorA ..> ConcreteProductA
    ConcreteCreatorB ..> ConcreteProductB`,
    javaCode: `// Product interface
interface Document {
    void open();
    void save();
}

// Concrete Products
class PDFDocument implements Document {
    public void open() { System.out.println("Opening PDF..."); }
    public void save() { System.out.println("Saving PDF..."); }
}

class WordDocument implements Document {
    public void open() { System.out.println("Opening Word..."); }
    public void save() { System.out.println("Saving Word..."); }
}

// Creator abstract class
abstract class Application {
    public abstract Document createDocument();
    
    public void newDocument() {
        Document doc = createDocument();
        doc.open();
    }
}

// Concrete Creators
class PDFApplication extends Application {
    public Document createDocument() {
        return new PDFDocument();
    }
}

class WordApplication extends Application {
    public Document createDocument() {
        return new WordDocument();
    }
}`,
    codeExplanation: 'The Factory Method pattern defines an interface (Document) and concrete implementations (PDFDocument, WordDocument). The abstract Creator class declares the factory method, while concrete creators override it to return specific product types. This allows adding new document types without modifying existing code.',
    alternatives: ['Abstract Factory', 'Builder', 'Prototype']
  },
  {
    id: 'observer',
    name: 'Observer',
    category: 'Behavioral',
    description: 'Defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.',
    whenToUse: [
      'When changes to one object require changing others without knowing how many',
      'When an object should notify other objects without assumptions',
      'For implementing event handling systems',
      'When building a publish-subscribe messaging system'
    ],
    whenNotToUse: [
      'When the order of notification matters',
      'When there are complex update dependencies',
      'When observers need to know about each other'
    ],
    keywords: ['notify', 'subscribe', 'event', 'publish', 'update automatically', 'one-to-many', 'state change', 'listener'],
    umlDiagram: `classDiagram
    class Subject {
        -observers: List~Observer~
        +attach(Observer)
        +detach(Observer)
        +notify()
    }
    class Observer {
        <<interface>>
        +update()
    }
    class ConcreteSubject {
        -state
        +getState()
        +setState()
    }
    class ConcreteObserver {
        -subject: Subject
        +update()
    }
    Subject <|-- ConcreteSubject
    Observer <|.. ConcreteObserver
    Subject o-- Observer
    ConcreteObserver --> ConcreteSubject`,
    javaCode: `import java.util.ArrayList;
import java.util.List;

// Observer interface
interface Observer {
    void update(String message);
}

// Subject class
class NewsAgency {
    private List<Observer> observers = new ArrayList<>();
    private String news;
    
    public void addObserver(Observer observer) {
        observers.add(observer);
    }
    
    public void removeObserver(Observer observer) {
        observers.remove(observer);
    }
    
    public void setNews(String news) {
        this.news = news;
        notifyObservers();
    }
    
    private void notifyObservers() {
        for (Observer observer : observers) {
            observer.update(news);
        }
    }
}

// Concrete Observer
class NewsChannel implements Observer {
    private String name;
    
    public NewsChannel(String name) {
        this.name = name;
    }
    
    public void update(String news) {
        System.out.println(name + " received: " + news);
    }
}

// Usage
NewsAgency agency = new NewsAgency();
agency.addObserver(new NewsChannel("BBC"));
agency.addObserver(new NewsChannel("CNN"));
agency.setNews("Breaking News!");`,
    codeExplanation: 'The Observer pattern consists of a Subject (NewsAgency) that maintains a list of Observers (NewsChannel). When the subject\'s state changes, it notifies all registered observers by calling their update() method. Observers can subscribe and unsubscribe dynamically.',
    alternatives: ['Mediator', 'Event Aggregator']
  },
  {
    id: 'strategy',
    name: 'Strategy',
    category: 'Behavioral',
    description: 'Defines a family of algorithms, encapsulates each one, and makes them interchangeable. Strategy lets the algorithm vary independently from clients that use it.',
    whenToUse: [
      'When you have many related classes differing only in behavior',
      'When you need different variants of an algorithm',
      'When an algorithm uses data clients shouldn\'t know about',
      'When behavior needs to change at runtime'
    ],
    whenNotToUse: [
      'When there are only a few algorithms that rarely change',
      'When the algorithms are simple and there are only 2-3 variants',
      'When clients don\'t need to know about different strategies'
    ],
    keywords: ['algorithm', 'interchangeable', 'behavior change', 'runtime', 'encapsulate', 'family of algorithms', 'vary behavior', 'switch behavior'],
    umlDiagram: `classDiagram
    class Context {
        -strategy: Strategy
        +setStrategy(Strategy)
        +executeStrategy()
    }
    class Strategy {
        <<interface>>
        +execute()
    }
    class ConcreteStrategyA {
        +execute()
    }
    class ConcreteStrategyB {
        +execute()
    }
    class ConcreteStrategyC {
        +execute()
    }
    Context o-- Strategy
    Strategy <|.. ConcreteStrategyA
    Strategy <|.. ConcreteStrategyB
    Strategy <|.. ConcreteStrategyC`,
    javaCode: `// Strategy interface
interface PaymentStrategy {
    void pay(int amount);
}

// Concrete Strategies
class CreditCardPayment implements PaymentStrategy {
    private String cardNumber;
    
    public CreditCardPayment(String cardNumber) {
        this.cardNumber = cardNumber;
    }
    
    public void pay(int amount) {
        System.out.println("Paid $" + amount + " via Credit Card");
    }
}

class PayPalPayment implements PaymentStrategy {
    private String email;
    
    public PayPalPayment(String email) {
        this.email = email;
    }
    
    public void pay(int amount) {
        System.out.println("Paid $" + amount + " via PayPal");
    }
}

// Context
class ShoppingCart {
    private PaymentStrategy paymentStrategy;
    
    public void setPaymentStrategy(PaymentStrategy strategy) {
        this.paymentStrategy = strategy;
    }
    
    public void checkout(int amount) {
        paymentStrategy.pay(amount);
    }
}

// Usage - Strategy can be changed at runtime
ShoppingCart cart = new ShoppingCart();
cart.setPaymentStrategy(new CreditCardPayment("1234-5678"));
cart.checkout(100);

cart.setPaymentStrategy(new PayPalPayment("user@email.com"));
cart.checkout(200);`,
    codeExplanation: 'The Strategy pattern encapsulates payment algorithms in separate classes implementing a common interface. The ShoppingCart (context) can switch between payment strategies at runtime without knowing the implementation details of each strategy.',
    alternatives: ['State', 'Command', 'Template Method']
  },
  {
    id: 'adapter',
    name: 'Adapter',
    category: 'Structural',
    description: 'Converts the interface of a class into another interface clients expect. Adapter lets classes work together that couldn\'t otherwise because of incompatible interfaces.',
    whenToUse: [
      'When you want to use an existing class with incompatible interface',
      'When you want to create reusable classes that cooperate with unrelated classes',
      'When integrating with legacy code or third-party libraries',
      'When you need to adapt several existing subclasses'
    ],
    whenNotToUse: [
      'When interfaces are similar and can be aligned easily',
      'When you can modify the source code directly',
      'When the adapter adds too much complexity'
    ],
    keywords: ['convert interface', 'incompatible', 'wrapper', 'legacy code', 'third-party', 'bridge', 'compatibility'],
    umlDiagram: `classDiagram
    class Target {
        <<interface>>
        +request()
    }
    class Adapter {
        -adaptee: Adaptee
        +request()
    }
    class Adaptee {
        +specificRequest()
    }
    class Client
    Client --> Target
    Target <|.. Adapter
    Adapter --> Adaptee`,
    javaCode: `// Target interface expected by the client
interface MediaPlayer {
    void play(String filename);
}

// Adaptee - existing class with incompatible interface
class AdvancedMediaPlayer {
    public void playVLC(String filename) {
        System.out.println("Playing VLC: " + filename);
    }
    
    public void playMP4(String filename) {
        System.out.println("Playing MP4: " + filename);
    }
}

// Adapter - bridges the gap
class MediaAdapter implements MediaPlayer {
    private AdvancedMediaPlayer advancedPlayer;
    private String format;
    
    public MediaAdapter(String format) {
        this.format = format;
        this.advancedPlayer = new AdvancedMediaPlayer();
    }
    
    public void play(String filename) {
        if (format.equalsIgnoreCase("vlc")) {
            advancedPlayer.playVLC(filename);
        } else if (format.equalsIgnoreCase("mp4")) {
            advancedPlayer.playMP4(filename);
        }
    }
}

// Client code
class AudioPlayer implements MediaPlayer {
    public void play(String filename) {
        String format = filename.substring(filename.lastIndexOf('.') + 1);
        
        if (format.equals("mp3")) {
            System.out.println("Playing MP3: " + filename);
        } else {
            MediaAdapter adapter = new MediaAdapter(format);
            adapter.play(filename);
        }
    }
}`,
    codeExplanation: 'The Adapter pattern wraps an incompatible class (AdvancedMediaPlayer) with an adapter (MediaAdapter) that implements the expected interface (MediaPlayer). The client (AudioPlayer) can now use advanced media formats through the unified MediaPlayer interface.',
    alternatives: ['Bridge', 'Decorator', 'Facade']
  },
  {
    id: 'decorator',
    name: 'Decorator',
    category: 'Structural',
    description: 'Attaches additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.',
    whenToUse: [
      'When you need to add responsibilities to objects without affecting other objects',
      'When extension by subclassing is impractical',
      'When responsibilities can be withdrawn dynamically',
      'When you want to combine behaviors flexibly'
    ],
    whenNotToUse: [
      'When the component class is heavyweight',
      'When the order of decorators matters significantly',
      'When you need to access the original component frequently'
    ],
    keywords: ['add responsibility', 'wrap', 'extend dynamically', 'flexible', 'combine behaviors', 'enhance', 'modify behavior'],
    umlDiagram: `classDiagram
    class Component {
        <<interface>>
        +operation()
    }
    class ConcreteComponent {
        +operation()
    }
    class Decorator {
        <<abstract>>
        -component: Component
        +operation()
    }
    class ConcreteDecoratorA {
        +operation()
        +addedBehavior()
    }
    class ConcreteDecoratorB {
        +operation()
        +addedState
    }
    Component <|.. ConcreteComponent
    Component <|.. Decorator
    Decorator <|-- ConcreteDecoratorA
    Decorator <|-- ConcreteDecoratorB
    Decorator o-- Component`,
    javaCode: `// Component interface
interface Coffee {
    String getDescription();
    double getCost();
}

// Concrete Component
class SimpleCoffee implements Coffee {
    public String getDescription() {
        return "Simple Coffee";
    }
    public double getCost() {
        return 2.00;
    }
}

// Decorator abstract class
abstract class CoffeeDecorator implements Coffee {
    protected Coffee decoratedCoffee;
    
    public CoffeeDecorator(Coffee coffee) {
        this.decoratedCoffee = coffee;
    }
    
    public String getDescription() {
        return decoratedCoffee.getDescription();
    }
    
    public double getCost() {
        return decoratedCoffee.getCost();
    }
}

// Concrete Decorators
class MilkDecorator extends CoffeeDecorator {
    public MilkDecorator(Coffee coffee) {
        super(coffee);
    }
    
    public String getDescription() {
        return decoratedCoffee.getDescription() + ", Milk";
    }
    
    public double getCost() {
        return decoratedCoffee.getCost() + 0.50;
    }
}

class SugarDecorator extends CoffeeDecorator {
    public SugarDecorator(Coffee coffee) {
        super(coffee);
    }
    
    public String getDescription() {
        return decoratedCoffee.getDescription() + ", Sugar";
    }
    
    public double getCost() {
        return decoratedCoffee.getCost() + 0.25;
    }
}

// Usage - decorators can be stacked
Coffee coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);
System.out.println(coffee.getDescription()); // Simple Coffee, Milk, Sugar
System.out.println("$" + coffee.getCost());  // $2.75`,
    codeExplanation: 'The Decorator pattern wraps objects with additional functionality. Each decorator implements the same interface and adds its behavior on top of the wrapped object. Decorators can be stacked to combine multiple behaviors dynamically.',
    alternatives: ['Composite', 'Strategy', 'Chain of Responsibility']
  }
];

export function analyzeAndFindPattern(problemStatement: string): DesignPattern | null {
  const lowerStatement = problemStatement.toLowerCase();
  
  // Score each pattern based on keyword matches
  let bestMatch: DesignPattern | null = null;
  let bestScore = 0;
  
  for (const pattern of designPatterns) {
    let score = 0;
    for (const keyword of pattern.keywords) {
      if (lowerStatement.includes(keyword.toLowerCase())) {
        score += 2;
      }
    }
    
    // Partial word matches
    const words = lowerStatement.split(/\s+/);
    for (const word of words) {
      for (const keyword of pattern.keywords) {
        if (keyword.toLowerCase().includes(word) || word.includes(keyword.toLowerCase())) {
          score += 1;
        }
      }
    }
    
    if (score > bestScore) {
      bestScore = score;
      bestMatch = pattern;
    }
  }
  
  // Return match only if score is significant
  return bestScore >= 2 ? bestMatch : designPatterns[0]; // Default to Singleton if no good match
}

export function getAlternativePatterns(pattern: DesignPattern): DesignPattern[] {
  return designPatterns.filter(p => pattern.alternatives.includes(p.name));
}
