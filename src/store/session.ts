import type {Session} from "@supabase/supabase-js"
import {create} from "zustand";
import {combine, devtools} from "zustand/middleware";

type State = {
    isLoaded: boolean,
    session: Session | null
}

const initialState: State = {
    isLoaded: false,
    session: null
}

const useSessionStore = create(
    devtools(
        combine(initialState, (set) => ({
            actions: {
                setSession: (session: Session | null) => set({session, isLoaded: true})
            }
        })),
        {
            name: "sessionStore"
        }
    )
);

export const useSession = () => useSessionStore(state => state.session);
export const useIsSessionLoaded = () => useSessionStore(state => state.isLoaded);

export const useSetSession = () => useSessionStore(store => store.actions.setSession);
