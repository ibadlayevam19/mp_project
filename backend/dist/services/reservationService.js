import { supabase } from "../config/supabaseClient.js";
export async function getReservationsByUser(user_id) {
    const { data, error } = await supabase.rpc("get_reservations_by_user", {
        p_user_id: user_id,
    });
    if (error)
        throw error;
    return data;
}
export async function cancelReservation(reservation_id) {
    const { data, error } = await supabase.rpc("cancel_reservation", {
        p_reservation_id: reservation_id,
    });
    if (error)
        throw error;
    return data;
}
