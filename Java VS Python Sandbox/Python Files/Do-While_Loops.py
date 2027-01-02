while True:
    print("""Menu
    1. Fries
    2. Burger
    3. Pizza
    
    4. Tacos
    5. Show again""")
    ans = 3

    if ans == 1 or ans == 2 or ans == 3 or ans == 4:
        print("You selection is confirmed")
        break
    elif ans != 5:
        print("Please enter a number for the options")
#There is no deicated do_while loop in python like java
#But this replicates the same function as a do-while loop
#It runs a set code first and thgen either repeats it or stops
#-depending on the condition
#This code is not the exact repllicate because we will need to replace line 9 with
#ans = int(input("Enter a number: "))
#We can't do this in web


