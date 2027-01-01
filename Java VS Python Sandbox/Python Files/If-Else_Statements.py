balance = 19
purchase = 15
if balance >= purchase:
    print("Accepted")
    balance = balance - purchase
    print(balance)   
else:
    print("Declined, Not enough balance")
    print(balance)     

rating = 4
if rating == 5:         
    print("Excellent")  
    
elif rating == 4 or rating == 3:    
    print("Good")
else:                       
    print("Not Satisfied")
#-------------------------------------------------------------------
#Now let's learn about If/Else Statements
#We use if statements to run some of code if a condition is satisfied
#Here is an example of a payment
#In this case the user has made a purchase of 15 bucks 
#If the user has more than 15 bucks 
#The purchase gets accepted and 15 bucks will subtract from his balance   
#This prints the remaining balance
#If the user has less than 15 the purchase will decline
#This print the users balance
#Here is another example
#The condition is (is rating equal to 5)
#This happens if the rating is exactly 5
#The condition is (if rating is equal to 4 or 3)
#This only happens if the rating is 4 or 3
#This says if rating is not 5, 4, or 3
#This happens if rating is 1 or 2
#We use elif if we want to add another condition in the if statement
