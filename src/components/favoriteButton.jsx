import { Heart } from "lucide-react";
import { Button } from "./button";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { addToFavorites, getUserFavorites, removeFromFavorites } from "@/services/api";
import { HeartFilledIcon } from "@radix-ui/react-icons";

export default function FavoriteButton({ productId }) {
    const { data, status } = useSession()
    const [userFavorites, setUserFavorites] = useState([])
    const router = useRouter()

    useEffect(() => {
        if (data?.user) {
            getUserFavorites(data.user._id, true)
                .then((favorites) => setUserFavorites(favorites))
                .catch((error) => console.error(error))
        }
    }, [])

    const handleFavorite = () => {
        if (userFavorites.includes(productId)) {
            removeFromFavorites(data.user._id, productId)
            setUserFavorites(userFavorites.filter((id) => id !== productId))
        } else {
            addToFavorites(data.user._id, productId)
            setUserFavorites([...userFavorites, productId])
        }
    }

    if (status === "unauthenticated") {
        return (
            <Button variant="outline" onClick={() => router.push("/auth/signin")}>
                <Heart className="w-4 h-4" />
            </Button>
        )
    }

    return (
        <Button variant="outline" onClick={handleFavorite}>
            {userFavorites.includes(productId) ? <HeartFilledIcon className="w-4 h-4" /> : <Heart className="w-4 h-4" />}
        </Button>
    )
}
