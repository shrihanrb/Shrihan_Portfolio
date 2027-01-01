import java.util.Scanner;

public class Do_While_Loops {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int ans;
        do {
            System.out.println("Menu");
            System.out.println("1. Fries");
            System.out.println("2. Burger");
            System.out.println("3. Pizza");
            System.out.println("4. Tacos");
            System.out.println("5. Show again");
            System.out.print("Please enter the number: ");
            ans = scanner.nextInt();
            }while (ans == 5);
            scanner.close();
    }
}