import type {IcqInterface} from "../utils/constants.ts";

export const icqReducer = (state: IcqInterface = initialState, action: any): IcqInterface => {
    switch (action.type) {
        case 'CHANGE_AVATAR':
            return {
                ...state,
                user: {
                    ...state.user,
                    avatar: action.payload || state.user.avatar
                }
            };
        case 'CHANGE_FOLLOWERS':
            return {
                ...state,
                stats: {
                    ...state.stats,
                    followers: action.payload ?? state.stats.followers
                }
            };
        case 'CHANGE_FOLLOWING':
            return {
                ...state,
                stats: {
                    ...state.stats,
                    following: action.payload ?? state.stats.following
                }
            };
        default:
            return state;
    }
};
