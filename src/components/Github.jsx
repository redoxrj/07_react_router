import { useEffect,useState } from "react"
import { useLoaderData } from "react-router-dom"
function Github() {
    // const [info,setInfo] =useState({})
    
    // useEffect(()=>{

    // const fetchGitHubApi = async()=>{
    //   try {
    //     const res = await fetch('https://api.github.com/users/redoxrj')
    //     const data = await res.json()
    //     console.log(data); // this will show data whatver we get from api
    //     setInfo(data)
    //     console.log(info); // ❌ won't show(console/print) updated state immediately but updated hogya hoga actually mein jab jsx mein values use kar rhey hogey
        
        
    //   } catch (error) {
        
    //   }

    // }

    // fetchGitHubApi()

    // },[])

    //MWTHOD 2 : more optomised way to handle async api request on any differnt page route while movinge from one route to another
    // now more optimised, more fast, lesser lag, actually works as on hover of that particlar route where mouse curoser is that api ka resposne promise pehly se hi call krke apney cahce meemory mein rakh lega ,wait krega or clcik krtey hi resolved data pass kar dega useLoaderData() hook ko us page par.
    // so ye useLoaderData useEffect hook se bhi pehely chlta hai 
     const info = useLoaderData ()
              
  return (
    <div>
        <h1>Github Repo's : {info?.public_repos} </h1>
        <img src={info?.avatar_url} alt="" title="github DP" style={{width:"300px",borderRadius:"50%"}}/>
      
    </div>
  )
}

export default Github

// export const gitHubApiCallOptimised =()=>{
//       return fetch('https://api.github.com/users/redoxrj')
//        .then((res)=> res.json())
// }
export const gitHubApiCallOptimised =async()=>{
      try {
        const res =await fetch('https://api.github.com/users/redoxrj')
        return res.json() // direct primomise hi retrun kar dia (*Promise<JSON>`.
        //So React Router loader receives the promise → waits → and passes the resolved data to useLoaderData() hook.
        
      } catch (error) {
        
      }
}
