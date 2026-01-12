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
}`
};

export function getRunnableCode(patternId: string): string {
  return runnableCodeExamples[patternId] || '// No runnable example available for this pattern';
}
