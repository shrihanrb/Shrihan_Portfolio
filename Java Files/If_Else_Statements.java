public class If_Else_Statements {
    public static void main(String[] args) {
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
        
        int rating = 4;
        if (rating == 5) {
            System.out.println("Excellent");
        } else if (rating == 4 || rating == 3) {
            System.out.println("Good");
        } else {
            System.out.println("Not Satisfied");
        }
//------------------------------------------------------------------
//Now let's learn about If/Else Statements
//We use if statements to run some of code only
// -if a condition is satisfied
//Here is an example of a payment
//In this case the user has made a purchase of 15 bucks 
//If the user has more than 15 bucks 
//The purchase gets accepted and 15 bucks will 
// -subtract from his balance   
//This prints the remaining balance
//If the user has less than 15 the purchase will decline
//This print the users balance
//Here is another example
//The condition is (is rating equal to 5)
//This happens if the rating is exactly 5
//The condition is (if rating is equal to 4 or 3)
//This only happens if the rating is 4 or 3
//This says if rating is not 5, 4, or 3
//This happens if rating is 1 or 2
    }
}