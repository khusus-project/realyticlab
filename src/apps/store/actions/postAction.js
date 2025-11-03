import { FETCH_ALL_POSTS } from "../constants/postConstant";

export function listenToAllPosts(posts) {
    return {
        type: FETCH_ALL_POSTS,
        payload: posts
    }
}