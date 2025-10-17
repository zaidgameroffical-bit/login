var firebaseConfig = {
  apiKey: "AIzaSyBN8xz28iBiTYnfFnK7S6atISYfMezjbQ8",
  authDomain: "firstfirebaseproject-56f85.firebaseapp.com",
  projectId: "firstfirebaseproject-56f85",
  storageBucket: "firstfirebaseproject-56f85.firebasestorage.app",
  messagingSenderId: "147341197639",
  appId: "1:147341197639:web:f1ce2fb7cc3fb8e6ab8c62",
  measurementId: "G-M0QCT3769P"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);


// console app 
var auth = firebase.auth();
console.log(app);





function signUp(){
  try{
      var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var passwordInput = document.getElementById("password");
    auth
    .createUserWithEmailAndPassword(emailInput.value,passwordInput.value)
    .then(function(response){
        console.log(response);
        Swal.fire({
  title: "Sign up succesfully....",
  text: "You clicked the button!",
  icon: "success"
});

    })
    .catch(function (error){
        console.log(error);
        
    })
  }
  catch(error){

    console.log(error);
    Swal.fire({
  title: error.code,
  icon: "error"
});
    
  }
}





function login(){
    try{

    var emailInput = document.getElementById("email");
    var passwordInput = document.getElementById("password");

    auth.signInWithEmailAndPassword(emailInput.vale,passwordInput.value)
    .then(function(response){
           console.log(response);
        Swal.fire({
  title: "Sign up succesfully....",
  icon: "success"
});
    })

    
    }

    catch(error){
        console.log(error);
    Swal.fire({
  title: error.code,
  icon: "error"
});

    }
}


function loginWithGoogle(){
        var provider = new firebase.auth.GoogleAuthProvider();

        firebase
        .auth()
        .signInWithPopup(provider)
        .then(function(response){
            console.log(response);
            
        })
        .catch(function (error) {
            console.log(error);
            
        })
}