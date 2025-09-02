// 1. React'ten 'useState' hook'unu import et.
import { useState } from "react";

function ProductCard(props) {
  const { product } = props;

  // 2. 'isLiked' adında bir state (durum) tanımla.
  // Başlangıç değeri 'false' (beğenilmemiş) olsun.
  // 'setIsLiked' ise bu durumu değiştirmek için kullanacağımız fonksiyondur.
  const [isLiked, setIsLiked] = useState(false);

  // 3. Butona tıklandığında çalışacak olan fonksiyon.
  const handleLikeClick = () => {
    // isLiked durumunun tam tersini ayarla (false ise true, true ise false yap).
    setIsLiked(!isLiked);
    console.log(product.name + " ürününün beğenilme durumu: " + !isLiked);
  };

  
  const buttonClassName = isLiked ? "like-button liked" : "like-button";

  if (!product) {
    return null;
  }

  return (
    <div className="product-card">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="product-image"
      />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">{product.price} TL</p>

      <button className={buttonClassName} onClick={handleLikeClick}>

        {isLiked ? "Beğenildi 👍" : "Beğen"}
      </button>
    </div>
  );
}

export default ProductCard;
