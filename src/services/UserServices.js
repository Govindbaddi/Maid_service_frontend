import axios from "axios";


const REST_API_BASE_URL = "http://localhost:5000/users";

export const UserServices = () =>{
    return axios.get(REST_API_BASE_URL)
} 

//or(two methods)


export const addUser = (user) =>  axios.post(REST_API_BASE_URL,user)

export const getUser = (userId) => axios.get(REST_API_BASE_URL + '/' + userId)

export const editUser = (userId,user) =>axios.put(REST_API_BASE_URL + '/' + userId,user)

export const deleteUser = (usedId) => axios.delete(REST_API_BASE_URL+ '/'+ usedId)