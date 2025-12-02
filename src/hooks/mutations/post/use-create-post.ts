import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createPostWithImages} from "@/api/post.ts";
import type {UseMutationCallback} from "@/types.ts";
import {QUERY_KEYS} from "@/lib/constant.ts";

export default function useCreatePost(callbacks: UseMutationCallback) {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createPostWithImages,
        onSuccess: () => {
            if(callbacks?.onSuccess) callbacks.onSuccess();
            queryClient.resetQueries({
                queryKey: QUERY_KEYS.post.list
            })
        },
        onError: (error) => {
            if(callbacks?.onError) callbacks.onError(error);
        }
    })
}