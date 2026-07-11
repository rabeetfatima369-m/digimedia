async fuction getUserData(id){
   try{
    const respose=await fetch(
         `https://jsonplaceholder.typicode.com/users/${id}`
    );
    if(responsive.ok){
        throw new Error(`HTTP error! status:${responsive.status}`);
    }
    const data=await responsive.json();
    return data;
   } catch(error){
    console.log("Error fetching or parsing data:", error);
    throw error;
   }
}
async function getPosts(id){

}
async function grtComments(id){

}
async function fetchData() {
try{
    const user=await getUserData(1);
    console.log('check user data', user)
    const post=await getPosts(user.id);
    const comments=await getComments(post.id);
    mappedFun(comments);
} catch(err){
    console.log("Error:", error)
}
}
fetchData();
const mappedFun=(data)=>{
    let commentsData=[...data];
    const parentDiv=documents.getElementById("containor");
    commentsData.map((item,index)=>{
        const newDiv=document.createElement("div");
        newDiv.innerHTML=`<h2>Name:${item.name} </h2>
        <h4>Name: ${item.email}</h4>
        <p>${item.body}</p>`;
        parentDiv.append(nerDiv);
    });
};