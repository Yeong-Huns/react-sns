import {useMutation, useQueryClient} from "@tanstack/react-query";
import {updatePost} from "@/api/post.ts";
import type {Post, UseMutationCallback} from "@/types.ts";
import {QUERY_KEYS} from "@/lib/constant.ts";

export default function useUpdatePost(callbacks: UseMutationCallback) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updatePost,
        onSuccess: (updatedPost) => {
            if(callbacks?.onSuccess) callbacks.onSuccess();
            queryClient.setQueryData<Post>(QUERY_KEYS.post.byId(updatedPost.id), (prevPost)=>{
                if(!prevPost) throw new Error(`${updatedPost.id} post not found`);
                return {...prevPost, ...updatedPost}
            })
        },
        onError: (error) => {
            if(callbacks?.onError) callbacks.onError(error);
        }
    })
}
