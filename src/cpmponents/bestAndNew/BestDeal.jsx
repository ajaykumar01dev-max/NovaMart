import React from "react";
import "./bestDeal.css";
import { ShoppingCart, Zap } from "lucide-react";

import phoneImg from "/s24.webp"; // ✅ Correct way to use local image

export default function BestDeal() {
    const deals = [
        {
            id: 1,
            title: "Samsung Galaxy S23 Ultra",
            description: "From $999.99 or $41.66/mo. for 24 months",
            price: "$999.99",
            oldPrice: "$1199.99",
            discount: "17% OFF",
            image: phoneImg
        },
        {
            id: 2,
            title: "iPhone 15 Pro",
            description: "From $1099.99 or $45.83/mo. for 24 months",
            price: "$1099.99",
            oldPrice: "$1299.99",
            discount: "15% OFF",
            image: phoneImg
        },
        {
            id: 3,
            title: "Google Pixel 8 Pro",
            description: "From $899.99 or $37.49/mo. for 24 months",
            price: "$899.99",
            oldPrice: "$999.99",
            discount: "10% OFF",
            image: phoneImg
        },
        ,
        {
            id: 3,
            title: "Google Pixel 8 Pro",
            description: "From $899.99 or $37.49/mo. for 24 months",
            price: "$899.99",
            oldPrice: "$999.99",
            discount: "10% OFF",
            image: phoneImg
        },
        ,
        {
            id: 3,
            title: "Google Pixel 8 Pro",
            description: "From $899.99 or $37.49/mo. for 24 months",
            price: "$899.99",
            oldPrice: "$999.99",
            discount: "10% OFF",
            image: phoneImg
        },
        {
            id: 3,
            title: "Google Pixel 8 Pro",
            description: "From $899.99 or $37.49/mo. for 24 months",
            price: "$899.99",
            oldPrice: "$999.99",
            discount: "10% OFF",
            image: phoneImg
        },
        ,
        {
            id: 3,
            title: "Google Pixel 8 Pro",
            description: "From $899.99 or $37.49/mo. for 24 months",
            price: "$899.99",
            oldPrice: "$999.99",
            discount: "10% OFF",
            image: phoneImg
        }
    ];

    return (
        <div className="bestDeal">
            <div className="bestDealHeader">
                <h2>Best Deals On Smart-Phones</h2>
                <button className="viewAllBtn">View All</button>
            </div>

            <div className="bestDealProducts">
                {deals.map((item) => (
                    <div className="mobileView" key={item.id}>
                        <div className="dealBadge">{item.discount}</div>

                        <img src={item.image} alt={item.title} />

                        <h3>{item.title}</h3>
                        <p className="desc">{item.description}</p>

                        <div className="priceRow">
                            <span className="price">{item.price}</span>
                            <span className="oldPrice">{item.oldPrice}</span>
                        </div>

                        <div className="btnRow">
                            <button className="cartBtn">
                                <ShoppingCart size={16} />
                                <span>Add To Cart</span>
                            </button>

                            <button className="shopBtn">
                                <Zap size={16} />
                                <span>Shop Now</span>
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}
