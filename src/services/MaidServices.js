import axios from "axios";


const MAID_API_BASE_URL = "http://localhost:5001/maids";

export const listMaid = ()=>{
    return axios.get(MAID_API_BASE_URL)
}

// export const maidservice = () => axios.get(MAID_API_BASE_URL)

export const createMaids = (maid) => axios.post(MAID_API_BASE_URL,maid)

export const getMaid = (maidId) => axios.get(MAID_API_BASE_URL + "/"+ maidId)

export const updateMaid = (maidId,maid) => axios.put(MAID_API_BASE_URL + "/"+ maidId, maid)

export const deleteMaid = (maidId)=> axios.delete(MAID_API_BASE_URL+ "/"+ maidId)
