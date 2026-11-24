import React, { useEffect } from 'react'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useFetchProductByIdQuery, useUpdateProductMutation } from '../../../../redux/features/products/productsApi'
import { useNavigate, useParams } from 'react-router-dom'
import Loading from '../../../../componennts/Loading'
import { UploadImage } from '../addProduct/UploadImage'
import TextInput from '../addProduct/TextInput'
import SelectInput from '../addProduct/selectInput'


const categories = [
    { label: "Select Category", value: "" },
    { label: "Accesories", value: "accesories" },
    { label: "Dress", value: "dress" },
    { label: "Jewellery", value: "jewellery" },
    { label: "Cosmetics", value: "cosmetics" },
]
const colors = [
    { label: "Select Color", value: "" },
    { label: "Black", value: "black" },
    { label: "Red", value: "red" },
    { label: "Gold", value: "gold" },
    { label: "Blue", value: "blue" },
    { label: "Siver", value: "silver" },
    { label: "Beige", value: "beige" },
    { label: "Green", value: "green" },
]


export const UpdateProduct = () => {
    const { id } = useParams();
    const { user } = useSelector(state => state.auth)

    const [product, setProduct] = useState({
        name: '',
        category: '',
        description: '',
        price: '',
        color: '',
        image: ''
    })
    const navigate = useNavigate()
    const [newImage, setNewImage] = useState(null)
    const { data, isLoading, error, refetch } = useFetchProductByIdQuery(id)
    const [updateProduct] = useUpdateProductMutation()





    const productData = data?.data?.product
    const { name, category, color, description, image: imageURL, price } = data?.data?.product || {}

    useEffect(() => {
        if (productData) {
            setProduct({
                name: productData.name || '',
                category: productData.category || '',
                description: productData.description || '',
                price: productData.price || '',
                color: productData.color || '',
                image: productData.imageURL || ''
            })
        }
    }, [productData?.name,
    productData?.category,
    productData?.description,
    productData?.price,
    productData?.color,
    productData?.imageURL
    ])

    if (isLoading) return <Loading />


    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({
            ...product,
            [name]: value,

        })
    }

    const handleImageChange = (image) => {
        setNewImage(image)
        setProduct(prev => ({
            ...prev,
            image: image
        }));

    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const updatedProduct = {
            ...product,
            image: newImage ? newImage : product.image,
            author: user?._id
        }
        try {
            console.log("Updating Product:", updatedProduct);
            const response = await updateProduct({ id: id, ...updatedProduct }).unwrap();
            console.log("Update Response:", response)
            alert("Product updated successfully!");

            await refetch()
            navigate("/dashboard/manage-products")
        } catch (error) {
            console.error('Failed to update product:', error)
            console.log("Status:", error?.status);
            console.log("Backend Error:", error?.data);
            console.log("Full Error:", error);
        }
    }
    return (
        <div className="container mx-auto mt-8">
            <h2 className="text-2xl font-bold mb-6">Update Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* product name */}
                <TextInput
                    label="Product Name"
                    name="name"
                    placeholder="Ex: Diamond Earrings"
                    value={product.name}
                    onChange={handleChange}
                />

                {/* category */}
                <SelectInput
                    label="Category"
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    options={categories}
                />

                {/* color */}
                <SelectInput
                    label="Color"
                    name="color"
                    value={product.color}
                    onChange={handleChange}
                    options={colors}
                />

                {/* price */}
                <TextInput
                    label="Price"
                    name="price"
                    type="number"
                    placeholder="50"
                    value={product.price}
                    onChange={handleChange}
                />

                {/* image upload */}
                <UploadImage
                    name="image"
                    id="image"
                    value={newImage || product.image}
                    setImage={handleImageChange}
                    placeholder='Upload a product image'
                />

                {/* description */}
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                        Description
                    </label>
                    <textarea
                        rows={6}
                        name="description"
                        id="description"
                        value={product.description}
                        placeholder='Write a product description'
                        onChange={handleChange}
                        className="add-product-InputCSS"
                    />
                </div>

                <div>
                    <button
                        type="submit"
                        className="add-product-btn"
                    >
                        Update
                    </button>
                </div>
            </form>
        </div>
    )
}
