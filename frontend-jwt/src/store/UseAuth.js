import { create } from "zustand";
import { persist } from 'zustand/middleware'
import axiosClient from "../config/axiosClient";

export const useAuth = create(
    persist((set, get) => ({
        currentUser: null,
        accessToken: null,
        loading: false,
        error: '',
        success: '',

        loginUser: async (form) => {
            set({ loading: true })
            try {
                const { data } = await axiosClient.post('/login', form, {
                    withCredentials: true
                })
                set({
                    accessToken: data.accessToken,
                    success: 'Login sukses',
                    error: '',
                    loading: false
                })
                await get().fetchMe()
            } catch (err) {
                set({
                    error: err?.response?.data?.msg || "Failed to login users",
                    loading: false,
                });
            }
        },

        registerUser: async (form) => {
            set({ loading: true })
            try {
                const { data } = await axiosClient.post('/register', form)
                await get().loginUser({
                    email: form.email,
                    password: form.password
                })
                set({ success: data.msg, error: '', loading: false })
            } catch (err) {
                set({
                    error: err?.response?.data?.msg || "Failed to register users",
                    loading: false,
                });
            }
        },

        fetchMe: async () => {
            try {
                const { data } = await axiosClient.get("/me", {
                    headers: {
                        Authorization: `Bearer ${get().accessToken || ''}`,
                    }, withCredentials: true
                })
                set({ currentUser: data.user })
            } catch (err) {
                set({
                    error: err?.response?.data?.msg || "Failed to get current users",
                    loading: false,
                });
            }
        },

        refreshToken: async () => {
            try {
                const { data } = await axiosClient.get('/token', {
                    withCredentials: true
                })
                set({ accessToken: data.accessToken })
                await get().fetchMe()
            } catch (err) {
                set({
                    accessToken: null, currentUser: null,
                    loading: false,
                });
            }
        },

        logoutUser: async () => {
            try {
                await axiosClient.delete('/logout', { withCredentials: true })
                set({
                    accessToken: null,
                    currentUser: null,
                    success: 'Logout sukses',
                    error: ''
                })
            } catch (err) {
                set({ error: 'Failed to logout', loading: false })
            }
        }
    }))
)