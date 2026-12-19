// keepInWorld.js

// keepInWorld.js

function keepInWorld(whichElement)
{
    let maxX = worldWidth - whichElement.offsetWidth;
    let maxY = worldHeight - whichElement.offsetHeight;

    let x = parseFloat(whichElement.style.left) || 0;
    let y = parseFloat(whichElement.style.top) || 0;

    if (x < 0)
    {
        whichElement.style.left = '0px';
    }
    if (x > maxX)
    {
        whichElement.style.left = maxX + 'px';
    }

    if (y < 0)
    {
        whichElement.style.top = '0px';
    }
    if (y > maxY)
    {
        whichElement.style.top = maxY + 'px';
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

