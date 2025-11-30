import { supabase } from "../config/supabaseClient.js";
export async function getBorrowingsByUser(user_id) {
    const { data, error } = await supabase.rpc("get_loans_by_user", {
        p_user_id: user_id,
    });
    if (error)
        throw error;
    return data;
}
