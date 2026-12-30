import axios from "axios";


// контакт з бекендом

export async function save(data) {
    try {
        console.log(data)
        const response = await axios.post("http://127.0.0.1:8000/save", data)
        return response
    } catch (error) {
        return error.response
        
    }
}