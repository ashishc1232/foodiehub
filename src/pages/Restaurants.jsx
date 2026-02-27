import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import api from "../api/Axios";
import { useAuth } from "../auth/authContext";

export default function Restaurants() {
  const [restaurant, setRestaurant] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await api.get("/restaurants");
        setRestaurant(response.data.data || response.data);
      } catch (error) {
        setError('Failed to load restaurants');
      } finally {
        setLoading(false)
      }
    }
    fetchRestaurants()
  }, []);
  const handleSelectRestaurant = (restaurantId) => {
    navigate(`/menu/${restaurantId}`)
  }
 
  if (loading) return <p className="text-blue-500">Loading Restaurants...</p>
  if (error) return <p className="text-red-500">{error}</p>

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-center text-3xl my-2 font-bold tracking-wider ">Restaurants</h2>
      <hr className="my-4" />
      <div className="">

        {restaurant.length === 0 && <p>No Restaurants available</p>}
        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 items-center text-center p-1">
          {restaurant.map((resto) => (
            <div className="border rounded-md" key={resto._id} onClick={() => handleSelectRestaurant(resto._id)}>
              <img src={resto.image} alt="" className="w-full h-56 rounded-md object-cover" />
              <h2 className="text-xl font-bold p-1">{resto.name}</h2>
              <p className="p-1">Location: {resto.location}</p>
            </div>
          )
          )}
        </div>
      </div>
    
    </div>
  )
}