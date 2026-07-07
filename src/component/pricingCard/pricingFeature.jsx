import React from 'react';
import { CircleCheckBig } from 'lucide-react';


const pricingFeature = ({feature}) => {
    return (
        <div>
            <p className='flex items-center gap-2'><CircleCheckBig />{feature}</p>
        </div>
    );
};

export default pricingFeature;