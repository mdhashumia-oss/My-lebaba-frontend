import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { getBaseUrl } from '../../../utils/getBaseUrl'


const productsApi = createApi({
   reducerPath: 'productsApi',

   baseQuery: fetchBaseQuery({ 
    baseUrl: `${getBaseUrl()}/api/products`,
    credentials: 'include'
 }),
tagTypes: ["Products"],
 endpoints: (builder) =>({
    fetchAllProducts: builder.query({
       query:({ category, color, minPrice, maxPrice, page = 1, limit = 8 }) =>{
        const queryParams = new URLSearchParams({
            category: category || '',
            color: color || '',
            minPrice: minPrice || 0,
            maxPrice: maxPrice || '',
            page: page.toString(),
            limit: limit.toString()
        })
        return `/?${queryParams}`
       },
       providesTags:["Products"]
    }),
    fetchProductById: builder.query({
    query:(id) =>`/${id}`,
    providesTags:(result, error, id)=>[{type:"Products", id}]
    }),
    addProducts: builder.mutation({
       query: (newProduct) =>({
        url: "/create-product",
        method: "POST",
        body: newProduct,
        credentials: 'include'
       }),
       invalidatesTags:["Products"]
    }),
    updateProduct: builder.mutation({
        query: ({id, ...rest})=>({
            url: `/update-product/${id}`,
            method:"PATCH",
            body: rest,
        }),
        invalidatesTags:["Products"]
    }),
    deleteProduct: builder.mutation({
        query:(id)=>({
            url:`/${id}`,
            method: "DELETE",
        }),
        invalidatesTags: (result, error, id)=>[{type:"Products", id}]
    })
 })
})

export const {
     useFetchAllProductsQuery,
     useFetchProductByIdQuery,
      useAddProductsMutation,
       useUpdateProductMutation, 
       useDeleteProductMutation } = productsApi

export default productsApi