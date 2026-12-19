// isTouching.js

// isTouching.js

function isTouching(a, b)
{
    let aOffset = Number(a.dataset.footOffset) || 0;
    let bOffset = Number(b.dataset.footOffset) || 0;

    let aPadX = Number(a.dataset.padX) || 0;
    let bPadX = Number(b.dataset.padX) || 0;

    let aFootHeight = Number(a.dataset.footHeight) || Math.min(40, a.offsetHeight);
    let bFootHeight = Number(b.dataset.footHeight) || Math.min(40, b.offsetHeight);

    let aX = parseFloat(a.style.left) || 0;
    let aY = parseFloat(a.style.top) || 0;
    let bX = parseFloat(b.style.left) || 0;
    let bY = parseFloat(b.style.top) || 0;

    let aLeft = aX + aPadX;
    let aRight = aX + a.offsetWidth - aPadX;
    let aBottom = aY + a.offsetHeight - aOffset;
    let aTop = aBottom - aFootHeight;

    let bLeft = bX + bPadX;
    let bRight = bX + b.offsetWidth - bPadX;
    let bBottom = bY + b.offsetHeight - bOffset;
    let bTop = bBottom - bFootHeight;

    if (aRight <= bLeft || aLeft >= bRight || aBottom <= bTop || aTop >= bBottom)
    {
        return false;
    }

    return true;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

