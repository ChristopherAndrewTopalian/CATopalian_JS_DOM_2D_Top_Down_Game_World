// cameraFollow.js

function cameraFollow(whichId)
{
    let target = ge(whichId);

    if (!target)
    {
        return;
    }

    // Find the middle of the character
    let centerX = target.offsetLeft + (target.offsetWidth / 2);

    /*
    // 0.5 = dead center of the div
    // 0.75 = lower portion of the div (lifts a bottom-aligned sprite up toward screen center)
    let centerY = target.offsetTop + (target.offsetHeight * 0.5);
    */

    let centerY = target.offsetTop + (target.offsetHeight / 2);

    // Subtract half the screen size so the character sits dead center
    let scrollX = centerX - (window.innerWidth / 2);
    let scrollY = centerY - (window.innerHeight / 2);

    window.scrollTo(scrollX, scrollY);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

