import React from "react";

function ComponentCon({ count, useName }) {

    return (
        <div>
            <p>Count: {count}</p>
            
            <h2>List of User Names:</h2>
            <ul>
                {useName.map((user, index) => (
                    <li key={index}>
                        {user.name}
                    </li>
                )
                )}

            </ul>
        </div>
    );
}

export default ComponentCon;
