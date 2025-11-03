import { FETCH_ALL_POSTS } from "../constants/postConstant";

const initialState = {
  listPosts: [],
};

export default function postReducer(state = initialState, { type, payload }) {
  switch (type) {
    case FETCH_ALL_POSTS:
      return {
        ...state,
        listPosts: payload,
      };
    default:
      return state;
  }
}
