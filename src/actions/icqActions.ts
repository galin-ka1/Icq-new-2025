export const CHANGE_AVATAR = 'CHANGE_AVATAR';

export const changeAvatar = (avatar: string) => ({
  type: CHANGE_AVATAR,
  payload: avatar,
});

export const FOLLOWERS = 'CHANGE_FOLLOWERS';
 export const followers = (followers: number) => ({
  type: FOLLOWERS,
  payload: followers,
 }
 )
export const FOLLOWING = 'CHANGE_FOLLOWING';
 export const following = (following: number) => ({
  type: FOLLOWING,
  payload: following,
 }
 )