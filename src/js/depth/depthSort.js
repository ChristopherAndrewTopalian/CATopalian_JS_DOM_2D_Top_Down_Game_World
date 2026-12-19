// depthSort.js

function depthSort()
{
    let solids = document.getElementsByClassName('solid');

    for (let i = 0; i < solids.length; i++)
    {
        let el = solids[i];
        let footOffset = Number(el.dataset.footOffset) || 0;
        let feetY = el.offsetTop + el.offsetHeight - footOffset;

        el.style.zIndex = Math.round(feetY);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

