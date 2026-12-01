

import React, { useEffect } from 'react'
import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { addBookAPI, generateBookAPI } from '../../services/allApi'
import { toast, ToastContainer } from 'react-toastify'
import useDebounce from '../../Hooks/useDebounce'




function UploadBookStatus() {

  const [bookDetails, setBookDetails] = useState({
    title: "", author: "", pages: "", imageURL: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: []
  })

  console.log(bookDetails);


  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  const debounceTitle = useDebounce(bookDetails.title,1000)

  useEffect(()=>{
    if(debounceTitle){
      console.log("gemini api call");
      generateBookAbstract()
    }
  },[debounceTitle])


  //generate book abstract

  const generateBookAbstract = async()=>{
    const result = await generateBookAPI(debounceTitle)
    console.log(result);
    setBookDetails({...bookDetails, abstract : result.data.content})
    
  }



  const handleImageUpload = (e) => {
    const imgFile = e.target.files[0]
    const uploadBooksArray = bookDetails.uploadImages
    uploadBooksArray.push(imgFile)
    setBookDetails({ ...bookDetails, uploadImages: uploadBooksArray })
    const url = URL.createObjectURL(imgFile)
    setPreview(url)
    const demoPreviewList = previewList
    demoPreviewList.push(url)
    setPreviewList(demoPreviewList)
  }


  //resetform

  const handleResetFrom = () => {
    setBookDetails({
      title: "", author: "", pages: "", imageURL: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: []
    })
    setPreview("")
    setPreviewList([])
  }


  const handleAddBook = async () => {
    const { title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages } = bookDetails

    if (!title || !author || !pages || !imageURL || !price || !discountPrice || !abstract || !publisher || !isbn || !language || !category || uploadImages.length == 0) {
      toast.info("please fill missing fields")
    } else {
      //api call

      const reqBody = new FormData()
      for (let key in bookDetails) {
        if (key != 'uploadImages') {
          reqBody.append(key, bookDetails[key])
        } else {
          bookDetails.uploadImages.forEach(imgFile => {
            reqBody.append("uploadImages", imgFile)
          })
        }
      }

      const result = await addBookAPI(reqBody)
      console.log(result);
      if(result.status == 201) {
        toast.success("book uploaded")
      } else {
        toast.error("result.response")
      }
      handleResetFrom()
    }

  }


  return (
    <>
      <div className='p-10 my-20 mx-5 bg-gray-200'>
        <h1 className='text-center text-3xl font-medium'>Upload Book Details</h1>
        <div className='md:grid grid-cols-2 mt-10 w-full'>
          <div className='px-3'>
            <div className='mb-3'>
              <input type='text' value={bookDetails.title} onChange={e => setBookDetails({ ...bookDetails, title: e.target.value })} placeholder='Book Title' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input type='text' value={bookDetails.author} onChange={e => setBookDetails({ ...bookDetails, author: e.target.value })} placeholder='Author' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input type='text' value={bookDetails.imageURL} onChange={e => setBookDetails({ ...bookDetails, imageURL: e.target.value })} placeholder='Book Cover Image URL' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input type='text' value={bookDetails.pages} onChange={e => setBookDetails({ ...bookDetails, pages: e.target.value })} placeholder='Total Pages' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input type='text' value={bookDetails.price} onChange={e => setBookDetails({ ...bookDetails, price: e.target.value })} placeholder='Original Price' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input type='text' value={bookDetails.discountPrice} onChange={e => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} placeholder='Discount Price' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <textarea type='text' value={bookDetails.abstract} onChange={e => setBookDetails({ ...bookDetails, abstract: e.target.value })} placeholder='Abstract' rows='5' className='w-full p-2 rounded bg-white' />
            </div>
          </div>

          <div className='px-3'>
            <div className='mb-3'>
              <input type='text' value={bookDetails.publisher} onChange={e => setBookDetails({ ...bookDetails, publisher: e.target.value })} placeholder='Publisher' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input type='text' value={bookDetails.isbn} onChange={e => setBookDetails({ ...bookDetails, isbn: e.target.value })} placeholder='ISBN' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input type='text' value={bookDetails.language} onChange={e => setBookDetails({ ...bookDetails, language: e.target.value })} placeholder='Language' className='w-full p-2 rounded bg-white' />
            </div>
            <div className='mb-3'>
              <input type='text' value={bookDetails.category} onChange={e => setBookDetails({ ...bookDetails, category: e.target.value })} placeholder='Category' className='w-full p-2 rounded bg-white' />
            </div>
            {/* upload book image */}
            <div className='mb-3 flex justify-center items-center mt-10'>
              <label htmlFor='bookImages'>
                <input type='file' id='bookImages' hidden onChange={e => handleImageUpload(e)} />
                <img width={'200px'} height={'200px'} src={preview ? preview : 'https://static.vecteezy.com/system/resources/previews/023/527/362/original/upload-icon-sign-symbol-green-design-transparent-background-free-png.png'} alt='book fil not found' />
              </label>
            </div>
          </div>
        </div>

        {/* display uploaad images */}

        {preview &&

          <div className='flex justify-center items-center'>
            {
              previewList?.map((imageURL, index) => (
                <img key={`${imageURL}-${index}`} width={'70px'} height={'70px'} className='mx-2' src={imageURL} alt=" book image not found" />
              ))
            }

            {
              previewList.length < 3 &&
              <label htmlFor='bookUpload'>
                <input type='file' id='bookUpload' hidden onChange={e => handleImageUpload(e)} />
                <FaPlus className='text-3xl ms-2' />
              </label>
            }

          </div>}



        {/* reset and add button */}
        <div className='flex md:justify-end justify-center w-full p-3 mt-8 gap-4'>
          <button className='bg-gray-600 text-white py-2 px-3 rounded hover:text-gray-600 hover:bg-white' onClick={handleResetFrom}>RESET</button>
          <button className='bg-gray-600 text-white py-2 px-3 rounded hover:text-gray-600 hover:bg-white' onClick={handleAddBook}>ADD BOOK DETAILS</button>
        </div>

        {/* toastify */}
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </div>
    </>
  )
}

export default UploadBookStatus