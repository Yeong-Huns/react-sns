import {useMutation} from "@tanstack/react-query";
import {createPost, createPostWithImages} from "@/api/post.ts";
import type {UseMutationCallback} from "@/types.ts";

export default function useCreatePost(callbacks: UseMutationCallback) {
    return useMutation({
        mutationFn: createPostWithImages,
        onSuccess: () => {
            if(callbacks?.onSuccess) callbacks.onSuccess();
        },
        onError: (error) => {
            if(callbacks?.onError) callbacks.onError(error);
        }
    })
}