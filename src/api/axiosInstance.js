import axios from 'axios'

const axiosInstance = axios.create({
    //baseURL:"http://localhost:3000",
    baseURL:"https://bookserver-1-g0yt.onrender.com",
    timeout:10000
})


//request interceptors : handling token by headers

axiosInstance.interceptors.request.use(
    (config)=>{
        const token = sessionStorage.getItem("token")
        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)

//response interceptors : handling Global /  common Error

axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("response resolved");
        return response
    },
    (error)=>{
        if(error.response){
            const status = error.response.status
            if(status==401){
                console.log("Unauthorized Access -Invalid");
                
            }else if(status==404){
                console.log("API Not Found!!");  
            }else if(status==500){
                console.log("server error");   
            }else if(error.request){
                console.log("client Error");
                return error.request
             //  console.log("no response from server");
                
            }else{
                console.log("Error :"+error.message);
                
            }
            return Promise.reject(error);
        }
    }
)


export default axiosInstance