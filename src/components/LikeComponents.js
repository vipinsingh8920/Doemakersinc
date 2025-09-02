import { postData } from "../helpers/axios";


export async function LikePost({item,user_id}){
    try{
     const data = {user_id:user_id,post_id:item._id};
     const result = await postData('post-like',data);
     console.log(result.data)
    return result.data;
    }catch(error){
      console.log(error)
    }
}