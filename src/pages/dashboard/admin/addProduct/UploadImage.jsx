import axios from 'axios';
import React, { useState } from 'react'
import { getBaseUrl } from '../../../../utils/getBaseUrl';


export const UploadImage = ({ name, id, value, setImage, label }) => {
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState("");


  const convertBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file)

      fileReader.onload = () => {
        resolve(fileReader.result)
      };
      fileReader.onerror = (error) => {
        reject(error)
      }
    })
  }

  const uploadSingleImage = async (base64) => {
    try {

      setLoading(true);

      const res = await axios.post(
        `${getBaseUrl()}/uploadImage`,
        { image: base64 }
      );

      const imageUrl = res.data.url;

      setUrl(imageUrl);
      setImage(imageUrl);

      console.log(res.data);
      alert("Uploaded image successfully!");

    } catch (error) {
      console.error("Upload Error:", error.response?.data || error.message);
      alert("Failed to upload image!");

    } finally {
      setLoading(false);
    }
  };

  const uploadImage = async (event) => {
    const files = event.target.files
    console.log("Files:", files)
    if (files.length === 0) return;
    const file = files[0];
    console.log("Image size:", (file.size / 1024 / 1024).toFixed(2), "MB");

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB");
      return;
    }

    try {
      const base64 = await convertBase64(file);
      await uploadSingleImage(base64);
    } catch (error) {
      console.error(error);
    }

  };

  return (
    <div>
      <label htmlFor={name} className='block text-sm font-medium text-gray-600'>{label}</label>
      <input type="file"
        onChange={uploadImage}
        name={name} id={name} className='add-product-InputCSS' />

      {
        loading && (
          <div className='mt-2 text-sm text-blue-600'>
            <p>Uploading....</p>
          </div>
        )
      }
      {
        url && (
          <div>
            <p>Image uploaded successfully!</p>
            <img src={url} alt='uploaded image' />
          </div>
        )
      }
    </div>
  );
};



