import axiosClient from "../config/axiosClient";
import { create } from 'zustand'
import { useAuth } from "./UseAuth";

export const useForm = create((set, get) => ({
    user: [],
    loading: false,
    error: "",
    success: "",

    // ambil daftar user (GET /users)
    fetchUser: async () => {
        set({ loading: true })
        try {
            const { data } = await axiosClient.get('/users', {
                headers: {
                    Authorization: `Bearer ${useAuth.getState().accessToken || ""}`
                }
            })
            set({ user: data, error: "", loading: false })
        } catch (err) {
            if (err.response?.status === 401) {
                set({ error: "Unauthorized", loading: false })
            } else { set({ error: err?.response?.data?.msg || "Failed to fetch user", loading: false }) }
        }
    },

    addUser: async (form) => {
        set({ loading: true })
        try {
            const { data } = await axiosClient.post('/users', form, {
                headers: {
                    Authorization: `Bearer ${useAuth.getState().accessToken}`
                }, withCredentials: true
            })
            await get().fetchUser()
        } catch (err) {
            set({ error: err?.response?.data?.msg || "Failed to add user", loading: false })
        }
    },

    updateUser: async (id, form) => {
        set({ loading: true })
        try {
            await axiosClient.patch(`/users/${id}`, form, {
                headers: {
                    Authorization: `Bearer ${useAuth.getState().accessToken}`
                }, withCredentials: true
            })
            await get().fetchUser()   // ✅ refresh daftar user
            set({ success: 'Berhasil update user', loading: false })
        } catch (err) {
            set({ error: err?.response?.data?.msg || "Failed to update user", loading: false })
        }
    },

    deleteUser: async (id) => {
        set({ loading: false })
        try {
            await axiosClient.delete(`/users/${id}`, {
                headers: {
                    Authorization:`Bearer ${useAuth.getState().accessToken}`
                }, withCredentials:true
            })
            set((state) => ({
                user: state.user.filter((user) => user.id !== id),
                success: 'Sukses delete user',
                loading:false
            }))
        } catch (err) {
            set({ error: err?.response?.data?.msg || "Failed to delete user", loading: false })

        }
    }
}))