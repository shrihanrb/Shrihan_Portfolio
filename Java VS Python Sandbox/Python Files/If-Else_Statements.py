print("""
#Now let's learn about If/Else Statements
#We use an if statement when we want some part of our code to execute only if a condition is tru or false
#Here is an example of a payment
balance = 19
purchase = 15
if balance >= purchase:
    print("Accepted")               #In this case the user has made a purchase of 15 bucks 
    balance = balance - purchase    #If the user has more than 15 bucks, the purchase gets accepted and 15 bucks will subtract from his balance   
    print(balance)                  #This prints the remaing balance

else:
    print("Declined, Not enough balance")#If the user has less than 15 the purchase will decline
    print(balance)                       #This print the users balance
#Here is another example
rating = 4
if rating == 5:         #The condition is (is rating equal to 5)
    print("Excellent")  #This happens if the rating is exactly 5
elif rating == 4 or rating == 3:    #The condition is (if rating is equal to 4 or 3)
    print("Good")                   #This only happens if the rating is 4 or 3
else:                       #This says if rating is not 5, 4, or 3
    print("Not Satisfied")  #This happens if rating is 1 or 2""")