import React from 'react'
import '../../styles/header.css'
import electronics from '../../assets/mobile.webp'


export default function Header() {
  const categories = [
    {
      categoryImage: electronics,
      categoryName: 'Electronics'
    },
    {
      categoryImage: electronics,
      categoryName: 'Clothing'
    },
    {
      categoryImage: electronics,
      categoryName: 'Appliances'
    },
    {
      categoryImage: electronics,
      categoryName: 'Books'
    },
    {
      categoryImage: electronics,
      categoryName: 'Toys'
    }
  ];
  return (
    <header className='headerSec'>
      {categories?.map((category, index) => (
        <div className="category" key={index}>
          <img src={category.categoryImage} alt={category.categoryName} />
          <p>{category.categoryName}</p>
        </div>
      ))}
    </header>
  )
}
