import { create } from "zustand";

import { storage } from "@/lib/storage";

interface AuthState {
    accessToken: string | null;
    isAuthenticated: boolean;

    setAccessToken: (token: string | null) => void;

    logout: () => void;
}

const initialToken = storage.getToken();

export const useAuthStore = create<AuthState>((set) => ({
    accessToken: initialToken,

    isAuthenticated: Boolean(initialToken),

    setAccessToken: (token) => {
        if (token) {
            storage.setToken(token);
        } else {
            storage.removeToken();
        }

        set({
            accessToken: token,
            isAuthenticated: token !== null,
        });
    },

    logout: () => {
        storage.removeToken();

        set({
            accessToken: null,
            isAuthenticated: false,
        });
    },
}));