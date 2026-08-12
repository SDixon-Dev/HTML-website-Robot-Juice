$(document).on('ready', function() {  
    sessionStore.setItem('Yes', 0); //sets the session to 0
    sessionStore.setItem('No', 0); 
  
   
    $('#PollYes').click(function(event) {  //when Poll yes button clicked, gets value of either local store or if none then session store
        event.preventDefault(); 
        try {
            var Yes = localStore.getItem('Yes') 
        } catch {
            var Yes = sessionStore.getItem('Yes'); 
        }
        
        Yes++; 
        
        var label = $(this).next(); 
        label.text( Yes.toString(10) + ' people have responded yes!'); //returns value of how many people respond
        
        localStore.setItem('Yes', Yes);
    });
  
    $('#PollNo').click(function(event) { //same as above but if the Poll no button was clicked
        event.preventDefault();  
        
        try {
            var No = localStore.getItem('No') 
        } catch {
            var No = sessionStore.getItem('No'); 
        }
        
        No++; 
        
        var label = $(this).next(); 
        label.text(No.toString(10) + ' people have responded no!');  
        localStore.setItem('No', No); 
    });
});