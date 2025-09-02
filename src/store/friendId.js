import { create } from "zustand";

const friendId = create(set=>{
    return{
        friend_id:null,
        setFriendId:friend_id=>set({friend_id}),
    }
});

export default friendId;