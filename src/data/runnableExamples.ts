import { DesignPattern } from './designPatterns';

// These are complete, runnable versions of the code examples
export const runnableCodeExamples: Record<string, string> = {
  singleton: `public class Main {
    public static void main(String[] args) {
        // Get the singleton instance
        Singleton singleton1 = Singleton.getInstance();
        Singleton singleton2 = Singleton.getInstance();
        
        // Both variables point to the same instance
        System.out.println("singleton1 == singleton2: " + (singleton1 == singleton2));
        
        // Execute business logic
        singleton1.businessLogic();
        
        System.out.println("Singleton pattern demonstration complete!");
    }
}

class Singleton {
    private static Singleton instance;
    private int counter = 0;
    
    private Singleton() {
        System.out.println("Singleton instance created!");
    }
    
    public static synchronized Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
    
    public void businessLogic() {
        counter++;
        System.out.println("Business logic executed. Counter: " + counter);
    }
}`,

  'factory-method': `public class Main {
    public static void main(String[] args) {
        // Create different document types using factory method
        Application pdfApp = new PDFApplication();
        Application wordApp = new WordApplication();
        
        System.out.println("Creating PDF document:");
        pdfApp.newDocument();
        
        System.out.println("\\nCreating Word document:");
        wordApp.newDocument();
        
        System.out.println("\\nFactory Method pattern demonstration complete!");
    }
}

interface Document {
    void open();
    void save();
}

class PDFDocument implements Document {
    public void open() { System.out.println("  Opening PDF document..."); }
    public void save() { System.out.println("  Saving PDF document..."); }
}

class WordDocument implements Document {
    public void open() { System.out.println("  Opening Word document..."); }
    public void save() { System.out.println("  Saving Word document..."); }
}

abstract class Application {
    public abstract Document createDocument();
    
    public void newDocument() {
        Document doc = createDocument();
        doc.open();
        doc.save();
    }
}

class PDFApplication extends Application {
    public Document createDocument() {
        System.out.println("  Factory creating PDFDocument");
        return new PDFDocument();
    }
}

class WordApplication extends Application {
    public Document createDocument() {
        System.out.println("  Factory creating WordDocument");
        return new WordDocument();
    }
}`,

  observer: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Create the subject (news agency)
        NewsAgency agency = new NewsAgency();
        
        // Create observers (news channels)
        NewsChannel bbc = new NewsChannel("BBC");
        NewsChannel cnn = new NewsChannel("CNN");
        NewsChannel fox = new NewsChannel("FOX");
        
        // Subscribe observers
        agency.addObserver(bbc);
        agency.addObserver(cnn);
        agency.addObserver(fox);
        
        // Publish news - all observers get notified
        System.out.println("Publishing first news:");
        agency.setNews("Breaking: New Java version released!");
        
        // Unsubscribe one observer
        System.out.println("\\nFOX unsubscribes...");
        agency.removeObserver(fox);
        
        // Publish another news
        System.out.println("\\nPublishing second news:");
        agency.setNews("Tech stocks rise 10%!");
        
        System.out.println("\\nObserver pattern demonstration complete!");
    }
}

interface Observer {
    void update(String message);
}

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

class NewsChannel implements Observer {
    private String name;
    
    public NewsChannel(String name) {
        this.name = name;
    }
    
    public void update(String news) {
        System.out.println("  " + name + " received: " + news);
    }
}`,

  strategy: `public class Main {
    public static void main(String[] args) {
        ShoppingCart cart = new ShoppingCart();
        
        // Pay with credit card
        System.out.println("=== Payment 1: Credit Card ===");
        cart.setPaymentStrategy(new CreditCardPayment("1234-5678-9012-3456"));
        cart.checkout(100);
        
        // Pay with PayPal
        System.out.println("\\n=== Payment 2: PayPal ===");
        cart.setPaymentStrategy(new PayPalPayment("user@email.com"));
        cart.checkout(200);
        
        // Pay with Crypto
        System.out.println("\\n=== Payment 3: Crypto ===");
        cart.setPaymentStrategy(new CryptoPayment("0x1234...abcd"));
        cart.checkout(500);
        
        System.out.println("\\nStrategy pattern demonstration complete!");
    }
}

interface PaymentStrategy {
    void pay(int amount);
}

class CreditCardPayment implements PaymentStrategy {
    private String cardNumber;
    
    public CreditCardPayment(String cardNumber) {
        this.cardNumber = cardNumber;
    }
    
    public void pay(int amount) {
        System.out.println("Paid $" + amount + " via Credit Card");
        System.out.println("Card: ****-****-****-" + cardNumber.substring(cardNumber.length() - 4));
    }
}

class PayPalPayment implements PaymentStrategy {
    private String email;
    
    public PayPalPayment(String email) {
        this.email = email;
    }
    
    public void pay(int amount) {
        System.out.println("Paid $" + amount + " via PayPal");
        System.out.println("Account: " + email);
    }
}

class CryptoPayment implements PaymentStrategy {
    private String wallet;
    
    public CryptoPayment(String wallet) {
        this.wallet = wallet;
    }
    
    public void pay(int amount) {
        System.out.println("Paid $" + amount + " via Cryptocurrency");
        System.out.println("Wallet: " + wallet);
    }
}

class ShoppingCart {
    private PaymentStrategy paymentStrategy;
    
    public void setPaymentStrategy(PaymentStrategy strategy) {
        this.paymentStrategy = strategy;
    }
    
    public void checkout(int amount) {
        if (paymentStrategy == null) {
            System.out.println("Please select a payment method!");
            return;
        }
        paymentStrategy.pay(amount);
    }
}`,

  adapter: `public class Main {
    public static void main(String[] args) {
        AudioPlayer player = new AudioPlayer();
        
        // Playing different formats
        System.out.println("=== Playing audio files ===\\n");
        
        player.play("song.mp3");
        player.play("movie.mp4");
        player.play("documentary.vlc");
        player.play("unknown.avi"); // Unsupported format
        
        System.out.println("\\nAdapter pattern demonstration complete!");
    }
}

interface MediaPlayer {
    void play(String filename);
}

class AdvancedMediaPlayer {
    public void playVLC(String filename) {
        System.out.println("Playing VLC file: " + filename);
        System.out.println("  [VLC codec initialized]");
    }
    
    public void playMP4(String filename) {
        System.out.println("Playing MP4 file: " + filename);
        System.out.println("  [MP4 codec initialized]");
    }
}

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

class AudioPlayer implements MediaPlayer {
    public void play(String filename) {
        String format = filename.substring(filename.lastIndexOf('.') + 1);
        
        if (format.equalsIgnoreCase("mp3")) {
            System.out.println("Playing MP3 file: " + filename);
            System.out.println("  [Native MP3 support]");
        } else if (format.equalsIgnoreCase("vlc") || format.equalsIgnoreCase("mp4")) {
            // Using adapter for advanced formats
            System.out.println("Using adapter for " + format.toUpperCase() + "...");
            MediaAdapter adapter = new MediaAdapter(format);
            adapter.play(filename);
        } else {
            System.out.println("Error: " + format + " format not supported");
        }
        System.out.println();
    }
}`,

  decorator: `public class Main {
    public static void main(String[] args) {
        System.out.println("=== Coffee Shop Order System ===\\n");
        
        // Order 1: Simple coffee
        Coffee order1 = new SimpleCoffee();
        System.out.println("Order 1: " + order1.getDescription());
        System.out.println("Price: $" + String.format("%.2f", order1.getCost()));
        
        // Order 2: Coffee with milk
        System.out.println();
        Coffee order2 = new SimpleCoffee();
        order2 = new MilkDecorator(order2);
        System.out.println("Order 2: " + order2.getDescription());
        System.out.println("Price: $" + String.format("%.2f", order2.getCost()));
        
        // Order 3: Coffee with milk and sugar
        System.out.println();
        Coffee order3 = new SimpleCoffee();
        order3 = new MilkDecorator(order3);
        order3 = new SugarDecorator(order3);
        System.out.println("Order 3: " + order3.getDescription());
        System.out.println("Price: $" + String.format("%.2f", order3.getCost()));
        
        // Order 4: Double milk, double sugar (decorators can stack!)
        System.out.println();
        Coffee order4 = new SimpleCoffee();
        order4 = new MilkDecorator(order4);
        order4 = new MilkDecorator(order4);  // Extra milk
        order4 = new SugarDecorator(order4);
        order4 = new WhippedCreamDecorator(order4);
        System.out.println("Order 4: " + order4.getDescription());
        System.out.println("Price: $" + String.format("%.2f", order4.getCost()));
        
        System.out.println("\\nDecorator pattern demonstration complete!");
    }
}

interface Coffee {
    String getDescription();
    double getCost();
}

class SimpleCoffee implements Coffee {
    public String getDescription() {
        return "Simple Coffee";
    }
    public double getCost() {
        return 2.00;
    }
}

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

class WhippedCreamDecorator extends CoffeeDecorator {
    public WhippedCreamDecorator(Coffee coffee) {
        super(coffee);
    }
    
    public String getDescription() {
        return decoratedCoffee.getDescription() + ", Whipped Cream";
    }
    
    public double getCost() {
        return decoratedCoffee.getCost() + 0.75;
    }
}`,

  builder: `public class Main {
    public static void main(String[] args) {
        System.out.println("=== Computer Configuration System ===\\n");
        
        // Budget configuration
        System.out.println("Building Budget Computer:");
        Computer budget = new Computer.ComputerBuilder("Intel i3", "MSI B450")
            .ram(8)
            .storage("256GB SSD")
            .build();
        System.out.println(budget);
        
        // Gaming configuration
        System.out.println("\\nBuilding Gaming Computer:");
        Computer gaming = new Computer.ComputerBuilder("Intel i7", "ASUS ROG")
            .ram(32)
            .storage("1TB SSD")
            .gpu(true)
            .build();
        System.out.println(gaming);
        
        // Workstation configuration
        System.out.println("\\nBuilding Workstation Computer:");
        Computer workstation = new Computer.ComputerBuilder("AMD Threadripper", "ASUS Pro")
            .ram(64)
            .storage("2TB SSD")
            .gpu(true)
            .build();
        System.out.println(workstation);
        
        // Minimal configuration
        System.out.println("\\nBuilding Minimal Computer:");
        Computer minimal = new Computer.ComputerBuilder("Intel Celeron", "Generic")
            .build();
        System.out.println(minimal);
        
        System.out.println("\\nBuilder pattern demonstration complete!");
    }
}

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
        return "Computer {" +
                "cpu='" + cpu + "'" +
                ", motherboard='" + motherboard + "'" +
                ", ram=" + ram + "GB" +
                ", storage='" + storage + "'" +
                ", gpu=" + gpu +
                "}";
    }
    
    public static class ComputerBuilder {
        private String cpu;
        private String motherboard;
        private int ram = 0;
        private String storage = "No storage";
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
}`,

  prototype: `public class Main {
    public static void main(String[] args) {
        System.out.println("=== Shape Cloning System ===\\n");
        
        // Create original shape
        Shape original = new Shape("Red", 10, 20, 100);
        System.out.println("Original: " + original);
        
        // Clone and modify
        System.out.println("\\nCloning and modifying...");
        Shape clone1 = original.clone();
        clone1.setColor("Blue");
        clone1.setRadius(150);
        System.out.println("Clone 1: " + clone1);
        
        Shape clone2 = original.clone();
        clone2.setColor("Green");
        clone2.setRadius(200);
        System.out.println("Clone 2: " + clone2);
        
        // Verify original is unchanged
        System.out.println("\\nOriginal (still unchanged): " + original);
        
        // Clone of a clone
        System.out.println("\\nCloning a clone...");
        Shape clone3 = clone1.clone();
        clone3.setColor("Yellow");
        System.out.println("Clone 3 (from clone 1): " + clone3);
        System.out.println("Clone 1 (still Blue): " + clone1);
        
        System.out.println("\\nPrototype pattern demonstration complete!");
    }
}

class Shape implements Cloneable {
    private String color;
    private int x;
    private int y;
    private int radius;
    
    public Shape(String color, int x, int y, int radius) {
        this.color = color;
        this.x = x;
        this.y = y;
        this.radius = radius;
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
    
    public void setRadius(int radius) {
        this.radius = radius;
    }
    
    public String toString() {
        return "Shape {color='" + color + "', x=" + x + ", y=" + y + 
               ", radius=" + radius + "}";
    }
}`,

  facade: `public class Main {
    public static void main(String[] args) {
        System.out.println("=== Computer Startup System ===\\n");
        
        // Create computer facade
        ComputerFacade computer = new ComputerFacade();
        
        // Simple startup - no need to know internal complexity
        System.out.println("Starting computer...");
        computer.start();
        
        System.out.println("Shutting down...");
        computer.shutdown();
        
        System.out.println("Facade pattern demonstration complete!");
    }
}

class CPU {
    public void freeze() { 
        System.out.println("  [CPU] Freezing CPU..."); 
    }
    public void jump(long position) { 
        System.out.println("  [CPU] Jumping to position " + position); 
    }
    public void execute() { 
        System.out.println("  [CPU] Executing..."); 
    }
}

class Memory {
    public void load(long position, byte[] data) {
        System.out.println("  [Memory] Loading " + data.length + " bytes at position " + position);
    }
}

class HardDrive {
    public byte[] read(long lba, int size) {
        System.out.println("  [HardDrive] Reading " + size + " bytes from sector " + lba);
        return new byte[size];
    }
}

class ComputerFacade {
    private CPU cpu = new CPU();
    private Memory memory = new Memory();
    private HardDrive hardDrive = new HardDrive();
    
    public void start() {
        System.out.println("Starting Computer (complex process hidden)...");
        cpu.freeze();
        memory.load(0, hardDrive.read(0, 4096));
        cpu.jump(0);
        cpu.execute();
        System.out.println("Computer started successfully!\\n");
    }
    
    public void shutdown() {
        System.out.println("Shutting down Computer (complex process hidden)...");
        System.out.println("  [All] Flushing caches...");
        System.out.println("  [All] Saving state...");
        System.out.println("Computer shut down successfully!\\n");
    }
}`,

  composite: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        System.out.println("=== File System Hierarchy ===\\n");
        
        // Create file system structure
        Directory root = new Directory("root");
        Directory docs = new Directory("Documents");
        Directory pics = new Directory("Pictures");
        
        // Add files
        File resume = new File("resume.pdf", 100);
        File letter = new File("letter.txt", 50);
        File photo1 = new File("vacation.jpg", 2000);
        File photo2 = new File("family.jpg", 1500);
        
        // Build hierarchy
        docs.add(resume);
        docs.add(letter);
        pics.add(photo1);
        pics.add(photo2);
        
        root.add(docs);
        root.add(pics);
        root.add(new File("readme.md", 75));
        
        // Display tree
        System.out.println("File System Tree:");
        root.display("");
        
        // Calculate sizes
        System.out.println("\\nTotal size: " + root.getSize() + " bytes");
        System.out.println("Documents folder size: " + docs.getSize() + " bytes");
        System.out.println("Pictures folder size: " + pics.getSize() + " bytes");
        
        System.out.println("\\nComposite pattern demonstration complete!");
    }
}

abstract class FileSystemNode {
    protected String name;
    
    public FileSystemNode(String name) {
        this.name = name;
    }
    
    public abstract int getSize();
    public abstract void display(String indent);
}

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
        System.out.println(indent + "📄 " + name + " (" + size + " bytes)");
    }
}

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
        System.out.println(indent + "📁 " + name);
        for (FileSystemNode child : children) {
            child.display(indent + "  ");
        }
    }
}`,

  command: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        System.out.println("=== Smart Home Command System ===\\n");
        
        // Create devices
        Light light = new Light();
        Fan fan = new Fan();
        
        // Create remote control
        RemoteControl remote = new RemoteControl();
        
        // Execute commands
        System.out.println("Executing commands...");
        remote.executeCommand(new LightOnCommand(light));
        remote.executeCommand(new FanOnCommand(fan));
        remote.executeCommand(new LightOffCommand(light));
        remote.executeCommand(new FanOffCommand(fan));
        
        // Undo operations
        System.out.println("\\nUndoing last 2 operations...");
        remote.undo();
        remote.undo();
        
        System.out.println("\\nCommand pattern demonstration complete!");
    }
}

interface Command {
    void execute();
    void undo();
}

class Light {
    public void on() {
        System.out.println("  💡 Light turned ON");
    }
    
    public void off() {
        System.out.println("  💡 Light turned OFF");
    }
}

class Fan {
    public void on() {
        System.out.println("  🌀 Fan turned ON");
    }
    
    public void off() {
        System.out.println("  🌀 Fan turned OFF");
    }
}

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

class FanOnCommand implements Command {
    private Fan fan;
    
    public FanOnCommand(Fan fan) {
        this.fan = fan;
    }
    
    public void execute() {
        fan.on();
    }
    
    public void undo() {
        fan.off();
    }
}

class FanOffCommand implements Command {
    private Fan fan;
    
    public FanOffCommand(Fan fan) {
        this.fan = fan;
    }
    
    public void execute() {
        fan.off();
    }
    
    public void undo() {
        fan.on();
    }
}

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
}`,

  state: `public class Main {
    public static void main(String[] args) {
        System.out.println("=== TCP Connection State Machine ===\\n");
        
        TCPConnection connection = new TCPConnection();
        
        // Initial state: Closed
        System.out.println("Connection status: CLOSED");
        connection.send("Hello");  // Error: can't send
        
        // Open connection
        System.out.println("\\nOpening connection...");
        connection.open();
        System.out.println("Connection status: ESTABLISHED");
        
        // Send data
        System.out.println("\\nSending data...");
        connection.send("Hello Server");
        connection.send("How are you?");
        
        // Close connection
        System.out.println("\\nClosing connection...");
        connection.close();
        System.out.println("Connection status: CLOSED");
        
        // Try to send after close
        System.out.println("\\nTrying to send after close...");
        connection.send("Hello");  // Error: can't send
        
        // Open again
        System.out.println("\\nReopening connection...");
        connection.open();
        connection.send("Connection reestablished");
        connection.close();
        
        System.out.println("\\nState pattern demonstration complete!");
    }
}

interface TCPState {
    void open(TCPConnection connection);
    void close(TCPConnection connection);
    void send(TCPConnection connection, String data);
}

class TCPEstablished implements TCPState {
    public void open(TCPConnection connection) {
        System.out.println("  ⚠️  Connection already established");
    }
    
    public void close(TCPConnection connection) {
        System.out.println("  ✓ Closing connection");
        connection.setState(new TCPClosed());
    }
    
    public void send(TCPConnection connection, String data) {
        System.out.println("  ✓ Sending: " + data);
    }
}

class TCPClosed implements TCPState {
    public void open(TCPConnection connection) {
        System.out.println("  ✓ Opening connection");
        connection.setState(new TCPEstablished());
    }
    
    public void close(TCPConnection connection) {
        System.out.println("  ⚠️  Already closed");
    }
    
    public void send(TCPConnection connection, String data) {
        System.out.println("  ❌ Error: Cannot send - connection is closed");
    }
}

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
}`,

  'template-method': `public class Main {
    public static void main(String[] args) {
        System.out.println("=== Data File Processing System ===\\n");
        
        // Process CSV file
        System.out.println("=== Processing CSV File ===");
        DataProcessor csvProcessor = new CSVProcessor();
        csvProcessor.process("data.csv");
        
        // Process JSON file
        System.out.println("=== Processing JSON File ===");
        DataProcessor jsonProcessor = new JSONProcessor();
        jsonProcessor.process("data.json");
        
        // Process XML file
        System.out.println("=== Processing XML File ===");
        DataProcessor xmlProcessor = new XMLProcessor();
        xmlProcessor.process("data.xml");
        
        System.out.println("Template Method pattern demonstration complete!");
    }
}

abstract class DataProcessor {
    // Template method - defines the algorithm structure
    public final void process(String filename) {
        readFile(filename);
        parseData();
        validateData();
        displayData();
    }
    
    // Common implementation
    private void readFile(String filename) {
        System.out.println("📖 Reading file: " + filename);
    }
    
    // Common validation
    private void validateData() {
        System.out.println("✓ Validating data...");
    }
    
    // Steps to be implemented by subclasses
    protected abstract void parseData();
    protected abstract void displayData();
}

class CSVProcessor extends DataProcessor {
    protected void parseData() {
        System.out.println("⚙️  Parsing CSV data...");
        System.out.println("  - Splitting by comma delimiter");
        System.out.println("  - Handling quoted fields");
        System.out.println("  - Escaping special characters");
    }
    
    protected void displayData() {
        System.out.println("📊 Displaying CSV data in table format\\n");
    }
}

class JSONProcessor extends DataProcessor {
    protected void parseData() {
        System.out.println("⚙️  Parsing JSON data...");
        System.out.println("  - Validating JSON structure");
        System.out.println("  - Building object tree");
        System.out.println("  - Processing nested objects");
    }
    
    protected void displayData() {
        System.out.println("📊 Displaying JSON data as formatted tree\\n");
    }
}

class XMLProcessor extends DataProcessor {
    protected void parseData() {
        System.out.println("⚙️  Parsing XML data...");
        System.out.println("  - Validating XML schema");
        System.out.println("  - Building DOM tree");
        System.out.println("  - Resolving namespaces");
    }
    
    protected void displayData() {
        System.out.println("📊 Displaying XML data as tree hierarchy\\n");
    }
}`
};

export function getRunnableCode(patternId: string): string {
  return runnableCodeExamples[patternId] || '// No runnable example available for this pattern';
}
