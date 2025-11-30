import {combine, devtools} from "zustand/middleware";
import {create} from "zustand";

const initialState = {
    isOpen: false
}

const usePostEditorModalStore = create(
    devtools(combine(initialState, (set) => ({
        actions: {
            open: () => set({isOpen: true}),
            close: () => set({isOpen: false})
        }
    })), {name: 'postEditorModalStore'})
)

export const useOpenPostEditorModal = () => usePostEditorModalStore((store) => store.actions.open);
export const useClosePostEditorModal = () => usePostEditorModalStore(store => store.actions.close);

export const usePostEditorModal = () => {
    const { isOpen, actions: { open, close } } = usePostEditorModalStore();
    return { isOpen, open, close };
}