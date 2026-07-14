let userId = document.getElementById("userId");

function userDetails({
  avatar_url,
  name,
  bio,
  followers,
  following,
  public_repos,
  html_url
}) {
  // const { avatar_url, name, bio, followers, following, public_repos } = result;

  if(!avatar_url){
     document.getElementById("secondDiv").innerHTML = `<h1 class ="notFound">User Not Found</h1>`
     return;
  }

   if(!bio){
    bio ='';
  }
  if(!name){
    name = "Name is not provided by user"
  }
 
 document.getElementById("secondDiv").innerHTML = `
    <div class="user">
      <img class="userImg" src= ${avatar_url} alt="">
      <div class="userName">
        <p > ${name}</p>
        <p> ${bio}</p>
      </div>
    </div>
    <div class="userInfo">
      <div class="userD">
        <div class="detail">
          <P>Follower</P>
          <P>${followers}</P>
        </div>
        <div class="detail">
          <P>Following</P>
          <P>${following}</P>
        </div>
        <div class="detail">
          <P>Repository</P>
          <P>${public_repos}</P>
        </div>
      </div>
    <a href="${html_url}" target="_blank">
    <button class="visiteUser" id ="visite" >visit Profile</button>
    </a>
    </div>
  
  `;
 
 
 

}

async function fetchUser(name) {
  let response = await fetch(`https://api.github.com/users/${name}`);
  let result = await response.json();
  userDetails(result);
}

document.getElementById("btn").addEventListener('click', () => {
     document.getElementById("secondDiv").innerHTML =`<div class="loader"></div>`; 
  let name = userId.value;
  document.getElementById("secondDiv").classList.remove("secondDivHidden")
  fetchUser(name);
  
});


//  document.getElementById("secondDiv").addEventListener('click', (e) => {
//   if(e.target.id==="visite"){
//     console.log("Dddd")

//   }

// });

