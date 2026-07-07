import React from 'react';
import PricingFeature from './pricingFeature.jsx';
const pricingCard = ({ pricing }) => {
    console.log(pricing);
    return (
        <div className='border-2 border-black p-4 m-4 bg-amber-100 rounded-2xl'>
            
            <div>
                <h3 className='text-3xl font-bold'>{pricing.plan_name}</h3>
                <h2 className='text-2xl font-semibold'>${pricing.price}</h2>
            </div>

            <div className='bg-amber-200 mt-4 rounded-[5px] p-4'>
                <p className='text-lg'>{pricing.description}</p>
                {
                    pricing.features.map((feature, index) => (
                        <PricingFeature key={index} feature={feature}></PricingFeature>
                    ))
                }
            </div>

        </div>
    );
};

export default pricingCard;