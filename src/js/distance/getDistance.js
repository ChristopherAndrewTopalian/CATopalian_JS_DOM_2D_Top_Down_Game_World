// getDistance.js

function getDistance(idA, idB)
{
    let a = ge(idA);
    let b = ge(idB);

    let ax = a.offsetLeft + (a.offsetWidth / 2);
    let ay = a.offsetTop + (a.offsetHeight / 2);

    let bx = b.offsetLeft + (b.offsetWidth / 2);
    let by = b.offsetTop + (b.offsetHeight / 2);

    return Math.hypot(bx - ax, by - ay);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

