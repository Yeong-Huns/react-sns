import {combine, devtools} from "zustand/middleware";
import {create} from "zustand";

type CreateMode = {
    isOpen: true,
    type: "CREATE"
}

type EditMode = {
    isOpen: true,
    type: "EDIT",
    postId: number,
    content: string,
    imageUrls: string[] | null
}

type OpenState = CreateMode | EditMode

type CloseState = { isOpen: false }

type State = CloseState | OpenState;

const initialState = {
    isOpen: false
} as State

const usePostEditorModalStore = create(
    devtools(combine(initialState, (set) => ({
        actions: {
            openCreate: () => set({isOpen: true, type: "CREATE"}),
            openEdit: (params: Omit<EditMode, "isOpen" | "type">) => set({isOpen: true, type:"EDIT", ...params}),
            close: () => set({isOpen: false})
        }
    })), {name: 'postEditorModalStore'})
)

export const useOpenCreatePostEditorModal = () => usePostEditorModalStore((store) => store.actions.openCreate);
export const useOpenEditPostEditorModal = () => usePostEditorModalStore((store) => store.actions.openEdit);
export const useClosePostEditorModal = () => usePostEditorModalStore(store => store.actions.close);

export const usePostEditorModal = () => {
    const store = usePostEditorModalStore();
    return store as typeof store & State
}
