// makeSurface.js

function makeSurface(whichData)
{
    let surface = ce('div');
    surface.id = whichData.id;
    surface.classList.add('surface');
    surface.style.userSelect = 'none';
    surface.style.position = 'absolute';
    surface.style.left = (whichData.x || 0) + 'px';
    surface.style.top = (whichData.y || 0) + 'px';
    surface.style.width = whichData.width + 'px';
    surface.style.height = whichData.height + 'px';
    surface.style.zIndex = whichData.zIndex || 1;
    surface.title = whichData.name;

    // Store ground feel right on the DOM element
    surface.dataset.surfaceType = whichData.surfaceType || 'road';
    surface.dataset.speedMultiplier = whichData.speedMultiplier || 1;

    if (whichData.texture)
    {
        surface.style.backgroundImage = "url('" + whichData.texture + "')";
        surface.style.backgroundRepeat = 'repeat';
        surface.style.backgroundSize = whichData.tileSize || '64px 64px';
    }
    else
    {
        surface.style.backgroundColor = whichData.color || 'rgb(80, 80, 85)';
    }

    ge('gameBoard').append(surface);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

