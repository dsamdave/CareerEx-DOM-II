
// // Events


// const container2 = document.getElementById("container2")
// // const text = document.getElementById("name")
// const button = document.getElementById("btn")



// button.addEventListener("click", nameOfFunctionToRun)



// function nameOfFunctionToRun (){
//     container2.innerHTML = `
//         <h1 id="name">Welcome</h1>
//     `
//     const text = document.getElementById("name")

//     text.textContent = "George Boma"
//     text.style.color = "green"
//     text.style.fontSize = "56px"
//     text.style.backgroundColor = "coral"
// }










// // DOM
// // DOM Manipulation


// // Selectors
// // Single Selectors

// const title = document.getElementById("title1")

// const title2 = document.querySelector("#title2")

// // console.log(title)
// // console.log(title2)

// title.style.color = "red"
// title.style.fontSize = "48px"

// title2.style.color = "white"
// title2.style.backgroundColor = "green"
// title2.style.padding = "20px"


// // Contents

// title.textContent = "David Sampson"
// title2.textContent = "Successful"

// const title3 = document.getElementById("title3")

// title3.innerText = "Whatever"


// const firstName = "David Sampson"
// const divTag = document.querySelector(".container")

// divTag.innerHTML = `
//     <div>
//         <img src="https://tse3.mm.bing.net/th/id/OIP.ezbTt21LyLKWJ0aeOOH-gAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="car">
//         <h1> ${firstName} </h1>
//         <h1> Welcome to Nigeria </h1>
//         <a href="https://www.google.com">Go to Google</a>
//         <h1> Welcome to Nigeria </h1>
//         <h1> Welcome to Nigeria </h1>
//         <h1> Welcome to Nigeria </h1>
//     </div>
// `











// // Multiple

// const tags = document.getElementsByClassName("")
// const tags2 = document.getElementsByTagName("h1")

// const tag3 = document.querySelectorAll("#title2")

// console.log(tags2[5])

// const fruit = ["apple", "Mango", "Orange", "guava"]

// const h4s = document.querySelectorAll(".para")

// for(let i = 0; i < fruit.length; i++){
//     h4s[i].style.fontSize = "48px"
//     h4s[i].textContent = fruit[i]
// }




// Form Validation

const form = document.getElementById("signupform")
let errorMsg = document.getElementById("errorMsg")

form.addEventListener("submit", submitFormFunction)

function submitFormFunction(e){
    e.preventDefault()

    const username = document.getElementById("username").value
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    if(username == "" || email == "" || password == ""){
        errorMsg.textContent = "All fields are required"
    } else {
        errorMsg.textContent = "Form submitted."
    }

    

    console.log({ username, email, password })
}





