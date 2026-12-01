import apiServices from "../API/apiService";


//RegisterAPI: called by auth component when register button is clicked
export const registerAPI = async(userData) => {
    return await apiServices('POST','/register',userData)
}


//LoginAPI: called by auth component when login button is clicked
export const loginAPI = async(userData) => {
    return await apiServices('POST','/login',userData)
}

//googleLoginAPI: called by auth component when googlelogin button is clicked
export const googleLoginAPI = async(userData) => {
    return await apiServices('POST','/google-login',userData)
}

//userUpdateAPI: called by edit component when edit button is clicked
export const userUpdateAPI = async(userId,userData) => {
    return await apiServices('PUT',`/edit-user/${userId}`,userData)
}


//addBookAPI: called by upload component when upload button is clicked
export const addBookAPI = async(bookDetails) => {
    return await apiServices('POST',`/books`,bookDetails)
}

//getHomeBooksAPI: called by home component when components loaded
export const getHomeBooksAPI = async() => {
    return await apiServices('GET',`/home-books`,{})
}


//getBooksPageAPI: called by books component when components loaded
export const getBooksPageAPI = async(searchKey) => {
    return await apiServices('GET',`/all-books?search=${searchKey}`,{})
}


//getUserBooksAPI: called by bookstatus component when components loaded
export const getUserBooksAPI = async() => {
    return await apiServices('GET',`/user-books`,{})
}

//getUserPurchaseBooksAPI: called by purchasebooks component when components loaded
export const getUserPurchaseBooksAPI = async() =>{
    return await apiServices("GET",`/bought-books`,{})
}

//removeUserBooksAPI : called by bookstatus compenents when delete button clicked
export const removeUserBooksAPI = async(bookId)=>{
    return await apiServices("DELETE",`/books/${bookId}`,{})
}

//viewUserBookAPI : called by view components when view button clicked
export const viewUserBookAPI = async(bookId)=>{
    return await apiServices("GET",`/view-books/${bookId}`,{})
}




//adminUpdateAPI : called by admin settings component when update button clicked

export const adminUpdateAPI = async(adminId,adminData)=>{
    return await apiServices("PUT",`/profile/${adminId}`,adminData)
}



//getAllBooksAPI : called by admin resource component when component loaded

export const getAllBooksAPI = async()=>{
    return await apiServices("GET",`/books-list`,{})
}

//getAllUsersAPI : called by admin resource component when component loaded

export const getAllUsersAPI = async()=>{
    return await apiServices("GET",`/users-list`,{})
}

//updateStatusAPI : called by admin resource compoents when approve button clicked

export const updateStatusAPI = async(id)=>{
    return await apiServices("PUT",`/status/${id}`,{})
}

//buyBookAPI : called by view component when buy button clicked

export const buyBookAPI = async (id) =>{
    return await apiServices("PUT",`/books/${id}/buy`,{})
}

//generateBookAPI : called by upload book component when title typed

export const generateBookAPI = async (title) =>{
    return await apiServices("POST",`/books-ai`,{title})
}