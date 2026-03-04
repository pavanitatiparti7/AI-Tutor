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
  },
  {
    id: 'builder',
    name: 'Builder',
    category: 'Creational',
    description: 'Separates the construction of a complex object from its representation, allowing the same construction process to create different representations. Builder pattern is useful when an object has many optional parameters or when the construction process is complex.',
    whenToUse: [
      'When an object requires many constructor parameters',
      'When some parameters are optional',
      'When the construction process involves multiple steps',
      'When you want to create immutable objects with complex initialization'
    ],
    whenNotToUse: [
      'When the object has few parameters',
      'When the construction process is simple and straightforward',
      'When all parameters are required'
    ],
    keywords: ['construct object', 'complex creation', 'optional parameters', 'step by step', 'fluent interface', 'immutable', 'construction process'],
    umlDiagram: `classDiagram
    class Director {
        -builder: Builder
        +construct()
    }
    class Builder {
        <<abstract>>
        +buildPartA()
        +buildPartB()
        +buildPartC()
        +getResult(): Product
    }
    class ConcreteBuilder {
        -product: Product
        +buildPartA()
        +buildPartB()
        +buildPartC()
        +getResult(): Product
    }
    class Product {
        -partA
        -partB
        -partC
    }
    Director o-- Builder
    ConcreteBuilder --|> Builder
    ConcreteBuilder --> Product`,
    javaCode: `// Product class
class Computer {
    private String cpu;
    private String motherboard;
    private int ram;
    private String storage;
    private boolean gpu;
    
    private Computer(ComputerBuilder builder) {
        this.cpu = builder.cpu;
        this.motherboard = builder.motherboard;
        this.ram = builder.ram;
        this.storage = builder.storage;
        this.gpu = builder.gpu;
    }
    
    public String toString() {
        return "Computer [CPU: " + cpu + ", MB: " + motherboard + 
               ", RAM: " + ram + "GB, Storage: " + storage + 
               ", GPU: " + gpu + "]";
    }
    
    // Builder inner class
    public static class ComputerBuilder {
        private String cpu;
        private String motherboard;
        private int ram;
        private String storage;
        private boolean gpu = false;
        
        public ComputerBuilder(String cpu, String motherboard) {
            this.cpu = cpu;
            this.motherboard = motherboard;
        }
        
        public ComputerBuilder ram(int ram) {
            this.ram = ram;
            return this;
        }
        
        public ComputerBuilder storage(String storage) {
            this.storage = storage;
            return this;
        }
        
        public ComputerBuilder gpu(boolean gpu) {
            this.gpu = gpu;
            return this;
        }
        
        public Computer build() {
            return new Computer(this);
        }
    }
}

// Usage
Computer computer = new Computer.ComputerBuilder("Intel i7", "ASUS Z390")
    .ram(16)
    .storage("512GB SSD")
    .gpu(true)
    .build();`,
    codeExplanation: 'The Builder pattern encapsulates the construction logic inside a builder class. The product (Computer) has a private constructor accepting the builder. The builder provides fluent methods for setting optional parameters, improving readability and making it easy to construct complex objects.',
    alternatives: ['Factory Method', 'Abstract Factory', 'Prototype']
  },
  {
    id: 'prototype',
    name: 'Prototype',
    category: 'Creational',
    description: 'Creates new objects by copying a prototype object rather than creating them from scratch. Prototype pattern is useful when object creation is expensive or when you need to maintain multiple similar objects.',
    whenToUse: [
      'When object creation is time-consuming or resource-intensive',
      'When you need many similar objects',
      'When you want to avoid subclassing',
      'When you want to reduce the number of classes in your system'
    ],
    whenNotToUse: [
      'When objects are simple and lightweight',
      'When deep cloning is complex or problematic',
      'When circular references exist in objects'
    ],
    keywords: ['clone', 'copy object', 'prototype', 'expensive creation', 'duplicate', 'similar objects', 'avoid subclassing'],
    umlDiagram: `classDiagram
    class Prototype {
        <<interface>>
        +clone(): Prototype
    }
    class ConcretePrototype {
        -property1
        -property2
        +clone(): Prototype
    }
    class Client {
        +operation()
    }
    Prototype <|.. ConcretePrototype
    Client --> Prototype`,
    javaCode: `// Prototype interface
interface Prototype extends Cloneable {
    Prototype clone();
}

// Concrete Prototype
class Shape implements Prototype {
    private String color;
    private int x, y;
    
    public Shape(String color, int x, int y) {
        this.color = color;
        this.x = x;
        this.y = y;
    }
    
    public Shape clone() {
        try {
            return (Shape) super.clone();
        } catch (CloneNotSupportedException e) {
            throw new RuntimeException("Clone not supported", e);
        }
    }
    
    public void setColor(String color) {
        this.color = color;
    }
    
    public String toString() {
        return "Shape [color=" + color + ", x=" + x + ", y=" + y + "]";
    }
}

// Usage
Shape original = new Shape("Red", 10, 20);
Shape copy1 = original.clone();
Shape copy2 = original.clone();

copy1.setColor("Blue");
System.out.println("Original: " + original);
System.out.println("Copy1: " + copy1);
System.out.println("Copy2: " + copy2);`,
    codeExplanation: 'The Prototype pattern involves creating an object that implements the Cloneable interface. The clone() method creates a shallow copy of the object. This is more efficient than creating a new object from scratch, especially for complex objects.',
    alternatives: ['Factory Method', 'Abstract Factory', 'Builder']
  },
  {
    id: 'facade',
    name: 'Facade',
    category: 'Structural',
    description: 'Provides a unified, simplified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use by hiding its complexity.',
    whenToUse: [
      'When you want to provide a simple interface to a complex subsystem',
      'When you want to decouple client code from complex components',
      'When you need to simplify a library or framework',
      'When you want to layer subsystems'
    ],
    whenNotToUse: [
      'When clients need to directly access low-level components',
      'When the facade becomes more complex than the subsystem',
      'When adding a facade would limit flexibility'
    ],
    keywords: ['simplify interface', 'complex subsystem', 'wrapper', 'unified interface', 'hide complexity', 'higher-level', 'decouple'],
    umlDiagram: `classDiagram
    class Facade {
        -subsystemA: SubsystemA
        -subsystemB: SubsystemB
        +operation()
    }
    class SubsystemA {
        +operationA()
    }
    class SubsystemB {
        +operationB()
    }
    class Client
    Client --> Facade
    Facade --> SubsystemA
    Facade --> SubsystemB`,
    javaCode: `// Complex subsystem classes
class CPU {
    public void freeze() { System.out.println("Freezing CPU..."); }
    public void jump(long position) { System.out.println("Jumping to " + position); }
    public void execute() { System.out.println("Executing..."); }
}

class Memory {
    public void load(long position, byte[] data) {
        System.out.println("Loading " + data.length + " bytes at " + position);
    }
}

class HardDrive {
    public byte[] read(long lba, int size) {
        System.out.println("Reading " + size + " bytes from sector " + lba);
        return new byte[size];
    }
}

// Facade
class ComputerFacade {
    private CPU cpu;
    private Memory memory;
    private HardDrive hardDrive;
    
    public ComputerFacade() {
        this.cpu = new CPU();
        this.memory = new Memory();
        this.hardDrive = new HardDrive();
    }
    
    public void start() {
        System.out.println("=== Starting Computer ===");
        cpu.freeze();
        memory.load(0, hardDrive.read(0, 1024));
        cpu.jump(0);
        cpu.execute();
        System.out.println("Computer started!\\n");
    }
}

// Usage - clients only interact with facade
ComputerFacade computer = new ComputerFacade();
computer.start();`,
    codeExplanation: 'The Facade pattern provides a unified interface (ComputerFacade) that simplifies interactions with complex subsystems (CPU, Memory, HardDrive). Clients only need to know about the facade, not the internal complexity.',
    alternatives: ['Adapter', 'Bridge', 'Proxy']
  },
  {
    id: 'composite',
    name: 'Composite',
    category: 'Structural',
    description: 'Composes objects into tree structures to represent part-whole hierarchies. Composite pattern lets clients treat individual objects and compositions of objects uniformly.',
    whenToUse: [
      'When you want to represent hierarchies of objects',
      'When clients should ignore composition or aggregation',
      'When you want to treat primitive and composite objects uniformly',
      'When building tree structures like file systems or GUI components'
    ],
    whenNotToUse: [
      'When the hierarchy is too deep',
      'When different types need different behavior',
      'When performance is critical'
    ],
    keywords: ['tree structure', 'part-whole', 'hierarchy', 'composite', 'leaf', 'uniform treatment', 'recursive composition'],
    umlDiagram: `classDiagram
    class Component {
        <<abstract>>
        +operation()
        +add(Component)
        +remove(Component)
        +getChild(int)
    }
    class Leaf {
        +operation()
    }
    class Composite {
        -children: List
        +operation()
        +add(Component)
        +remove(Component)
        +getChild(int)
    }
    Component <|-- Leaf
    Component <|-- Composite
    Composite o-- Component`,
    javaCode: `import java.util.ArrayList;
import java.util.List;

// Component interface
abstract class FileSystemNode {
    protected String name;
    
    public FileSystemNode(String name) {
        this.name = name;
    }
    
    public abstract int getSize();
    public abstract void display(String indent);
}

// Leaf
class File extends FileSystemNode {
    private int size;
    
    public File(String name, int size) {
        super(name);
        this.size = size;
    }
    
    public int getSize() {
        return size;
    }
    
    public void display(String indent) {
        System.out.println(indent + "File: " + name + " (" + size + " bytes)");
    }
}

// Composite
class Directory extends FileSystemNode {
    private List<FileSystemNode> children = new ArrayList<>();
    
    public Directory(String name) {
        super(name);
    }
    
    public void add(FileSystemNode node) {
        children.add(node);
    }
    
    public void remove(FileSystemNode node) {
        children.remove(node);
    }
    
    public int getSize() {
        int size = 0;
        for (FileSystemNode child : children) {
            size += child.getSize();
        }
        return size;
    }
    
    public void display(String indent) {
        System.out.println(indent + "Directory: " + name);
        for (FileSystemNode child : children) {
            child.display(indent + "  ");
        }
    }
}

// Usage
Directory root = new Directory("root");
Directory documents = new Directory("Documents");
File file1 = new File("resume.pdf", 100);
File file2 = new File("letter.txt", 50);

documents.add(file1);
documents.add(file2);
root.add(documents);
root.add(new File("image.jpg", 500));

root.display("");
System.out.println("Total size: " + root.getSize() + " bytes");`,
    codeExplanation: 'The Composite pattern defines a component interface (FileSystemNode) with leaf (File) and composite (Directory) implementations. Directories can contain both files and other directories, creating a tree structure. Clients can treat files and directories uniformly.',
    alternatives: ['Decorator', 'Iterator', 'Visitor']
  },
  {
    id: 'command',
    name: 'Command',
    category: 'Behavioral',
    description: 'Encapsulates a request as an object, allowing you to parameterize clients with different requests, queue requests, and support undoable operations.',
    whenToUse: [
      'When you want to parameterize objects with requests',
      'When you want to queue requests, schedule them, or execute them remotely',
      'When you want to support undo/redo functionality',
      'When you want to structure a system around high-level operations'
    ],
    whenNotToUse: [
      'When commands are simple and infrequent',
      'When you don\'t need queuing or undo functionality',
      'When the overhead of command objects is not justified'
    ],
    keywords: ['encapsulate request', 'undo redo', 'queue request', 'command object', 'execute', 'invoke', 'macro', 'callback'],
    umlDiagram: `classDiagram
    class Command {
        <<interface>>
        +execute()
        +undo()
    }
    class ConcreteCommand {
        -receiver: Receiver
        -arguments
        +execute()
        +undo()
    }
    class Receiver {
        +action()
    }
    class Invoker {
        -command: Command
        +setCommand(Command)
        +executeCommand()
    }
    Command <|.. ConcreteCommand
    ConcreteCommand --> Receiver
    Invoker --> Command`,
    javaCode: `import java.util.ArrayList;
import java.util.List;

// Command interface
interface Command {
    void execute();
    void undo();
}

// Receiver
class Light {
    public void on() {
        System.out.println("Light is ON");
    }
    
    public void off() {
        System.out.println("Light is OFF");
    }
}

// Concrete Commands
class LightOnCommand implements Command {
    private Light light;
    
    public LightOnCommand(Light light) {
        this.light = light;
    }
    
    public void execute() {
        light.on();
    }
    
    public void undo() {
        light.off();
    }
}

class LightOffCommand implements Command {
    private Light light;
    
    public LightOffCommand(Light light) {
        this.light = light;
    }
    
    public void execute() {
        light.off();
    }
    
    public void undo() {
        light.on();
    }
}

// Invoker
class RemoteControl {
    private List<Command> commandHistory = new ArrayList<>();
    
    public void executeCommand(Command command) {
        command.execute();
        commandHistory.add(command);
    }
    
    public void undo() {
        if (!commandHistory.isEmpty()) {
            Command command = commandHistory.remove(commandHistory.size() - 1);
            command.undo();
        }
    }
}

// Usage
Light light = new Light();
RemoteControl remote = new RemoteControl();

remote.executeCommand(new LightOnCommand(light));
remote.executeCommand(new LightOffCommand(light));
remote.undo();
remote.undo();`,
    codeExplanation: 'The Command pattern encapsulates requests as objects (LightOnCommand, LightOffCommand). The invoker (RemoteControl) holds and executes commands without knowing their details. Commands can be queued, logged, and undone by maintaining history.',
    alternatives: ['Callback', 'Strategy', 'Prototype']
  },
  {
    id: 'state',
    name: 'State',
    category: 'Behavioral',
    description: 'Allows an object to alter its behavior when its internal state changes. The object will appear to change its class. State pattern is useful when an object\'s behavior depends on its state and must change at runtime.',
    whenToUse: [
      'When behavior depends on state and changes at runtime',
      'When you have large conditional statements based on state',
      'When state transitions are complex',
      'When you want to eliminate large conditional statements'
    ],
    whenNotToUse: [
      'When there are only a few states',
      'When state transitions are simple',
      'When objects rarely change state'
    ],
    keywords: ['state dependent', 'behavior change', 'state machine', 'state transition', 'context', 'eliminate conditionals'],
    umlDiagram: `classDiagram
    class Context {
        -state: State
        +setState(State)
        +request()
    }
    class State {
        <<interface>>
        +handle(Context)
    }
    class ConcreteStateA {
        +handle(Context)
    }
    class ConcreteStateB {
        +handle(Context)
    }
    Context o-- State
    State <|.. ConcreteStateA
    State <|.. ConcreteStateB`,
    javaCode: `// State interface
interface TCPState {
    void open(TCPConnection connection);
    void close(TCPConnection connection);
    void send(TCPConnection connection, String data);
}

// Concrete States
class TCPEstablished implements TCPState {
    public void open(TCPConnection connection) {
        System.out.println("Connection already established");
    }
    
    public void close(TCPConnection connection) {
        System.out.println("Closing connection...");
        connection.setState(new TCPClosed());
    }
    
    public void send(TCPConnection connection, String data) {
        System.out.println("Sending: " + data);
    }
}

class TCPClosed implements TCPState {
    public void open(TCPConnection connection) {
        System.out.println("Opening connection...");
        connection.setState(new TCPEstablished());
    }
    
    public void close(TCPConnection connection) {
        System.out.println("Already closed");
    }
    
    public void send(TCPConnection connection, String data) {
        System.out.println("Error: Cannot send data, connection closed");
    }
}

// Context
class TCPConnection {
    private TCPState state = new TCPClosed();
    
    public void setState(TCPState state) {
        this.state = state;
    }
    
    public void open() {
        state.open(this);
    }
    
    public void close() {
        state.close(this);
    }
    
    public void send(String data) {
        state.send(this, data);
    }
}

// Usage
TCPConnection connection = new TCPConnection();
connection.open();
connection.send("Hello");
connection.close();
connection.send("Goodbye");`,
    codeExplanation: 'The State pattern encapsulates state-dependent behavior in separate state classes. The context (TCPConnection) delegates requests to the current state object. Changing behavior is as simple as changing the state reference.',
    alternatives: ['Strategy', 'Template Method', 'Bridge']
  },
  {
    id: 'template-method',
    name: 'Template Method',
    category: 'Behavioral',
    description: 'Defines the skeleton of an algorithm in a method, deferring some steps to subclasses. Template Method lets subclasses redefine certain steps without changing the algorithm\'s structure.',
    whenToUse: [
      'When you have a common algorithm with varying steps',
      'When you want to avoid code duplication',
      'When you want to control subclass extensions',
      'When the algorithm steps have a specific order that must be maintained'
    ],
    whenNotToUse: [
      'When the algorithm is simple',
      'When subclasses have completely different implementations',
      'When you need dynamic behavior changes'
    ],
    keywords: ['algorithm structure', 'defer steps', 'subclass implementation', 'skeleton', 'hook methods', 'invariant', 'varying steps'],
    umlDiagram: `classDiagram
    class AbstractClass {
        <<abstract>>
        +templateMethod()
        #primitiveOperationA()
        #primitiveOperationB()
        +concreteOperation()
    }
    class ConcreteClassA {
        #primitiveOperationA()
        #primitiveOperationB()
    }
    class ConcreteClassB {
        #primitiveOperationA()
        #primitiveOperationB()
    }
    AbstractClass <|-- ConcreteClassA
    AbstractClass <|-- ConcreteClassB`,
    javaCode: `// Abstract class with template method
abstract class DataProcessor {
    // Template method - defines the structure
    public final void process(String filename) {
        readData(filename);
        parseData();
        displayData();
    }
    
    // Common implementation
    private void readData(String filename) {
        System.out.println("Reading file: " + filename);
    }
    
    // Steps to be implemented by subclasses
    protected abstract void parseData();
    protected abstract void displayData();
}

// Concrete implementations
class CSVProcessor extends DataProcessor {
    protected void parseData() {
        System.out.println("Parsing CSV data...");
        System.out.println("  - Splitting by comma");
        System.out.println("  - Handling quoted fields");
    }
    
    protected void displayData() {
        System.out.println("Displaying data in table format");
    }
}

class JSONProcessor extends DataProcessor {
    protected void parseData() {
        System.out.println("Parsing JSON data...");
        System.out.println("  - Validating JSON structure");
        System.out.println("  - Building object tree");
    }
    
    protected void displayData() {
        System.out.println("Displaying data in JSON format");
    }
}

class XMLProcessor extends DataProcessor {
    protected void parseData() {
        System.out.println("Parsing XML data...");
        System.out.println("  - Validating XML schema");
        System.out.println("  - Building DOM tree");
    }
    
    protected void displayData() {
        System.out.println("Displaying data in XML tree format");
    }
}

// Usage
DataProcessor csvProcessor = new CSVProcessor();
csvProcessor.process("data.csv");

System.out.println();

DataProcessor jsonProcessor = new JSONProcessor();
jsonProcessor.process("data.json");`,
    codeExplanation: 'The Template Method pattern defines the skeleton in an abstract method (process). The algorithm steps are decomposed into protected abstract methods that subclasses implement. This maintains algorithmic structure while allowing variations in specific steps.',
    alternatives: ['Strategy', 'State', 'Factory Method']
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
