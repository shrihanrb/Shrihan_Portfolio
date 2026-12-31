public class If_ELse_Statements {
    public static void main(String[] args) {
        //We use if else statements to execute a block of command only when a condition is satisied
        //Let's look at this payment example
        int balance = 19;
        int purchase = 15;
        if (purchase <= balance) {
        System.out.println("Accepted!");
        balance -= purchase;
        System.out.println(balance);
        }
        else {
        System.out.println("You don't have enough balance");
        System.out.println(balance);
    }
    }
}