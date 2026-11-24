import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { getBaseUrl } from '../../../utils/getBaseUrl'

// query: get methods
// multion: get methods(post,put,patch,delete)

const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({
        baseUrl: `${getBaseUrl()}/api/auth`,
        credentials: "include"
    }),
    tagTypes: ['Users'],

    endpoints: (builder) => ({
        registerUser: builder.mutation({
            query: (newUser) => ({
                url: "/register",
                method: 'POST',
                body: newUser
            })
        }),
        loginUser: builder.mutation({
            query: (credntials) => ({
                url: "/login",
                method: 'POST',
                body: credntials
            })
        }),
        logoutUser: builder.mutation({
            query: () => ({
                url: "/logout",
                method: 'POST'

            })
        }),
        editProfile: builder.mutation({
            query: ({ id, profileData }) => ({
                url: `/edit-profile/${id}`,
                method: 'PATCH',
                body: profileData
            })
        }),
        getUsers: builder.query({
            query: () => ({
                url: "/users",
                method: 'GET'
            }),
            refetdhOnMount: true,
            invalidatesTags: ['Users']

        }),
        deleteUser: builder.mutation({
            query: (userId) => ({
                url: `/users/${userId}`,
                method: "DELETE"
            })
           
            }),
             updateUserRole: builder.mutation({
                query: ({ userId, role }) => ({
                    url: `/users/${userId}`,
                    method: "PUT",
                    body: {role}
                }),
                refetchOnMount: true,
                invalidatesTags: ['Users']
        })

    })
})

export const { useLoginUserMutation, useRegisterUserMutation, useLogoutUserMutation,
     useEditProfileMutation, useGetUsersQuery, useDeleteUserMutation, useUpdateUserRoleMutation } = authApi;

export default authApi;