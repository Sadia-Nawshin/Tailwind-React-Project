import React from 'react';

const link = ({route}) => {
    return (
        <li className="hover:text-black px-4 mr-10">
            <a href={route.path}>{route.name}</a>
        </li>
    );
};

export default link;