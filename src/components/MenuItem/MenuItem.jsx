import styles from "./MenuItem.module.css";

const MenuItem = ({
  dish,
  isWishlisted,
  onAddToWishlist,
  onRemoveFromWishlist,
}) => {
  return (
    <div className={styles.menuItem}>
      <h2>{dish.strMeal}</h2>

      <img src={dish.strMealThumb} alt={dish.strMeal} />

      <button className={styles.detailsButton}>
        DETAILS
      </button>

      {isWishlisted ? (
        <button
          className={styles.wishlistButton}
          onClick={() => onRemoveFromWishlist(dish.idMeal)}
        >
          Remove from Wishlist
        </button>
      ) : (
        <button
          className={styles.wishlistButton}
          onClick={() => onAddToWishlist(dish)}
        >
          Add to Wishlist
        </button>
      )}
    </div>
  );
};

export default MenuItem;