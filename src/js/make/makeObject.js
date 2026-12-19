// makeObject.js

function makeObject(whichData)
{
    let obj = ce('div');
    obj.id = whichData.id;
    obj.classList.add('solid');
    obj.style.userSelect = 'none';
    obj.style.position = 'absolute';
    obj.style.left = (whichData.x || 0) + 'px';
    obj.style.top = (whichData.y || 0) + 'px';
    obj.style.width = whichData.width + 'px';
    obj.style.height = whichData.height + 'px';
    obj.style.zIndex = whichData.zIndex || 2;
    obj.dataset.mass = whichData.mass || 1000;
    obj.dataset.footHeight = whichData.footHeight || 0;
    obj.dataset.footOffset = whichData.footOffset || 0;
    obj.dataset.padX = whichData.padX || 0;

    obj.title = whichData.name;

    if (whichData.texture)
    {
        obj.style.backgroundImage = "url('" + whichData.texture + "')";
        //obj.style.backgroundSize = 'contain';
        obj.style.backgroundSize = whichData.backgroundSize || 'contain';
        obj.style.backgroundRepeat = 'no-repeat';
        obj.style.backgroundPosition = 'center bottom';
    }
    else
    {
        obj.style.backgroundColor = whichData.color || 'rgb(120, 80, 40)';
        obj.style.border = '2px solid rgb(255, 255, 255)';
    }

    ge('gameBoard').append(obj);

    makeElementDraggable(obj);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

