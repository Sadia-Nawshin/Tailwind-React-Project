import React from 'react';
import { use } from 'react';
import PricingCard from '../pricingCard/pricingCard.jsx';
import DaisyPricing from '../daisyPricing/daisyPricing.jsx';

const pricingOptions = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);
    return (
        <div>
            <h2 className='text-5xl text-center font-semibold m-4 text-amber-800'>Get Our Membership</h2>
            <div className = "grid md:grid-cols-2 gap-4 lg:grid-cols-3">
                {
                    //pricingData.map(pricing =><PricingCard key={pricing.id} pricing={pricing}></PricingCard>)

                    pricingData.map(pricing => <DaisyPricing key={pricing.id} pricing={pricing}></DaisyPricing>)
                    
                }
            </div>

        </div>
        

        
    );
};

export default pricingOptions;