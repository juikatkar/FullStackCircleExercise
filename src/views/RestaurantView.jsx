import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import MenuItem from "../components/MenuItem/MenuItem.jsx";

import styles from "./RestaurantView.module.css";
import NavBar from "../components/NavBar/NavBar.jsx";
import SearchField from "../components/SearchField/SearchField.jsx";

const RestaurantView = () => {
  const [dishes, setDishes] = useState([]);
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (dish) => {
    const alreadyExists = wishlist.some((item) => item.idMeal === dish.idMeal);

    if (!alreadyExists) {
      setWishlist([...wishlist, dish]);
    }
  };

  const removeFromWishlist = (idMeal) => {
    setWishlist(wishlist.filter((dish) => dish.idMeal !== idMeal));
  };

  const isInWishlist = (idMeal) => {
    return wishlist.some((dish) => dish.idMeal === idMeal);
  };

  const fetchDishes = useDebouncedCallback(() => {
    let currentEffect = true;

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      .then((res) => {
        if (!res.ok) {
          return { meals: null };
        }

        return res.json();
      })
      .then((result) => {
        if (!currentEffect) return;
        setDishes(result.meals ?? []);
      })
      .catch(() => {
        if (!currentEffect) return;
        setDishes([]);
      });

    return () => {
      currentEffect = false;
    };
  }, 500);

  useEffect(() => {
    fetchDishes();
  }, [search, fetchDishes]);

  return (
    <>
      <NavBar>
        <h1>ReDI React Restaurant</h1>
        <SearchField search={search} setSearch={setSearch} />
      </NavBar>

      <div className={styles.restaurantWrapper}>
        <h2>Wishlist</h2>

        {wishlist.length > 0 ? (
          <div className={styles.menu}>
            {wishlist.map((dish) => (
              <MenuItem
                key={dish.idMeal}
                dish={dish}
                isWishlisted={true}
                onAddToWishlist={addToWishlist}
                onRemoveFromWishlist={removeFromWishlist}
              />
            ))}
          </div>
        ) : (
          <p>No wishlist items yet.</p>
        )}

        <h2>Menu</h2>

        <div className={styles.menu}>
          {dishes.length > 0 ? (
            dishes.map((dish) => (
              <MenuItem
                key={dish.idMeal}
                dish={dish}
                isWishlisted={isInWishlist(dish.idMeal)}
                onAddToWishlist={addToWishlist}
                onRemoveFromWishlist={removeFromWishlist}
              />
            ))
          ) : (
            <p>No dishes found :(</p>
          )}
        </div>
      </div>
    </>
  );
};

export default RestaurantView;