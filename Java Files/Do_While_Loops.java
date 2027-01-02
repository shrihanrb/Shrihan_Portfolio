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
            ans = 3;
            }while (ans == 5);
            scanner.close();
//---------------------------------------------------------------------------------
//This is a do-while loop
//It first executes the code and then depending on the condition
//it will repeat or stop
//Here all the scanner programs are here so the user can input their desired number
//But because this is in web we cant do that
//To do that in other java program we just have to change line 15 to
//ans = keyboard.nextInt();
    }
}
