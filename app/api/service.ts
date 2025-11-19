import { supabase } from "@/lib/supabase-client";

export const fetchTableData = async () => {
    const { data, error } = await supabase
        .from('restaurant_table')
        .select('table_id, token')

        if (error) throw new Error;
        return data;
}

