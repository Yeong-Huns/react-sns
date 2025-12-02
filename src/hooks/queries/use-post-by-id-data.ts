import {QUERY_KEYS} from "@/lib/constant.ts";
import {useQuery} from "@tanstack/react-query";
import {fetchPostById} from "@/api/post.ts";
import {useSession} from "@/store/session.ts";

export function usePostByIdData({postId, type}: {postId: number, type: "FEED" | "DETAIL"}) {
    const session = useSession();
    return useQuery({
        queryKey: QUERY_KEYS.post.byId(postId),
        queryFn: () => fetchPostById({postId, userId: session!.user.id}),
        enabled: type !== "FEED"
    })
}
