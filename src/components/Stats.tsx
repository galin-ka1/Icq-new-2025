import Avatar from "./Avatar.tsx";
import type { IcqInterface } from "../utils/constants.ts";
import { useDispatch, useSelector } from "react-redux";

const Stats = () => {
    const { name } = useSelector((state: IcqInterface) => state.user);
    const followers = useSelector((state: IcqInterface) => state.stats.followers);
    const following = useSelector((state: IcqInterface) => state.stats.following);
    const dispatch = useDispatch();

    return (
        <div className="user-stats">
            <div>
                <Avatar />
                <p>Name: {name}</p>
            </div>
            <div className="stats">
                <div
                    onClick={() => dispatch({ type: "CHANGE_FOLLOWERS", payload: followers + 1 })}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch({ type: "CHANGE_FOLLOWERS", payload: Math.max(followers - 1, 0) });
                    }}
                >
                    Followers: {followers}
                </div>

                <div
                    onClick={() => dispatch({ type: "CHANGE_FOLLOWING", payload: following + 1 })}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch({ type: "CHANGE_FOLLOWING", payload: Math.max(following - 1, 0) });
                    }}
                >
                    Following: {following}
                </div>
            </div>
        </div>
    );
};

export default Stats;

