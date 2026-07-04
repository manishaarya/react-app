import { create }  from "zustand";
import { getRestaurantList } from "../utils/restaurantList";

type RestaurantData = {
    id: number;
    name: string;
    promoted?: boolean
}
type RestaurantDatastore = {
    data: any[]
    message: string
    status: boolean
    setData: () => Promise<void>
    setPromoted: () => void
}

export const useRestaurantDataStore = create<RestaurantDatastore>((set) => ({
    data: [],
    message: "Hello",
    status: true,
    setData: async () => {
        const data = await getRestaurantList();
        set ((state)=> {
            console.log(data);
            return {
                ...state,
                data: data
            }
        })
    },
    setPromoted: ()=> {
        set((state)=> ({
            data: {
                ...state.data,
                promoted:true
            }
        }))
    }
}))