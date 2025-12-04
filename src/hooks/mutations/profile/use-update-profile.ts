import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {ProfileEntity, UseMutationCallback} from "@/types.ts";
import {updateProfile} from "@/api/profile.ts";
import {QUERY_KEYS} from "@/lib/constant.ts";

export function useUpdateProfile(callbacks?: UseMutationCallback) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateProfile,
        onSuccess: async (updatedProfile) => {
            if(callbacks?.onSuccess) callbacks.onSuccess();

            queryClient.setQueryData<ProfileEntity>(QUERY_KEYS.profile.byId(updatedProfile.id), updatedProfile);
            await queryClient.resetQueries({
                queryKey: QUERY_KEYS.post.list
            });
        },
        onError: (error) => {
            if(callbacks?.onError) callbacks.onError(error);
        }
    })
}
