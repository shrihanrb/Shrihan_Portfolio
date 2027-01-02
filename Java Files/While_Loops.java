public class While_Loops {
    public static void main(String[] args) {
        int hp = 15;
        int hit = 3;
        while (hp >= 0) {
            System.out.println(hp);
            hp -= hit;
        }
        System.out.print("You died");
//------------------------------------------------------
//Here hp keeps decreasing while you have more than 0 hp
    }
}