import React from 'react';

const link = ({route}) => {
    return (
        <div>
            <a href={route.path}>{route.name}</a>
        </div>
    );
};

export default link;