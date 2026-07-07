import React from 'react';
import { use } from 'react';
import PricingCard from '../pricingCard/pricingCard.jsx';

const pricingOptions = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);
    return (
        <div>
            <h2 className='text-5xl'>get our membership</h2>
            <div className = "grid md:grid-cols-3 gap-4">
                {
                    pricingData.map(pricing =><PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                    
                }
            </div>

        </div>
        

        
    );
};

export default pricingOptions;