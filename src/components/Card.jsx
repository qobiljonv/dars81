function Card({ desert }) {
  return (
    <div className="card">
      <picture>
        <source
          media="(min-width:996px )"
          srcSet={`${desert.image.desktop}`}
          sizes="250"
        />
        <source
          media="(min-width:768px )"
          srcSet={`${desert.image.tablet}`}
          sizes="213"
        />
        <source
          media="(min-width:375px )"
          srcSet={`${desert.image.mobile}`}
          sizes="327"
        />
        <img className="card__image" src={`${desert.image.thumbnail}`} alt="" />
      </picture>
      <div className="card__btn">
        <button className="card__add__to">
          <img src="" alt="" />
          <span>Add to Cart</span>
        </button>
      </div>
      <div className="card__body">
        <p className="card__category">{desert.category}</p>
        <p className="card__name">{desert.name}</p>
        <p className="card__price">{desert.price}$</p>
      </div>
    </div>
  );
}

export default Card;
