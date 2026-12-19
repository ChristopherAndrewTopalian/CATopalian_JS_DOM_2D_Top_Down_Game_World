// getSurfaceUnder.js

function getSurfaceUnder(whichElement)
{
    let footOffset = Number(whichElement.dataset.footOffset) || 0;
    let footX = whichElement.offsetLeft + (whichElement.offsetWidth / 2);
    let footY = whichElement.offsetTop + whichElement.offsetHeight - footOffset;

    let surfaces = document.getElementsByClassName('surface');

    // Loop backwards so higher/newer patches layered on top of a road win
    for (let i = surfaces.length - 1; i >= 0; i--)
    {
        let s = surfaces[i];

        let left = s.offsetLeft;
        let right = s.offsetLeft + s.offsetWidth;
        let top = s.offsetTop;
        let bottom = s.offsetTop + s.offsetHeight;

        if (footX >= left && footX <= right && footY >= top && footY <= bottom)
        {
            return s;
        }
    }

    return null;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

