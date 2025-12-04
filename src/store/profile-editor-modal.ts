import {combine, devtools} from "zustand/middleware";
import {create} from "zustand";

const initialState = {
    isOpen: false,
}

const useProfileEditorModalStore = create(
    devtools(
        combine(initialState, (set) => ({
            actions: {
                open: () => set({isOpen: true}),
                close: () => set({isOpen: false}),
            }
        })), {name: 'profileEditorModalStore'}
    )
)

export const useOpenProfileEditorModal = () => useProfileEditorModalStore(store => store.actions.open);
export const useProfileEditorModal = () => useProfileEditorModalStore();
