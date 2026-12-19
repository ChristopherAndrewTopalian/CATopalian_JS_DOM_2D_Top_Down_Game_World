// makePlayer.js

function makePlayer(whichData)
{
    // outer container (holds position, dragging, and thought bubble)
    let player = ce('div');
    player.id = whichData.id;
    player.classList.add('solid');
    player.style.userSelect = 'none';
    player.style.position = 'absolute';
    player.style.left = (whichData.x || 0) + 'px';
    player.style.top = (whichData.y || 0) + 'px';
    player.style.width = whichData.width + 'px';
    player.style.height = whichData.height + 'px';
    player.style.zIndex = whichData.zIndex || 4;
    player.title = whichData.name;
    player.dataset.speed = whichData.speed || 4;
    player.dataset.mass = whichData.mass || 1;
    player.dataset.defaultFacing = whichData.defaultFacing || 'right';

    player.dataset.defaultFacing = whichData.defaultFacing || 'right';
    player.dataset.footHeight = whichData.footHeight || 16;
    player.dataset.footOffset = whichData.footOffset || 0;
    player.dataset.padX = whichData.padX || 0;
    //player.style.outline = '2px solid lime';

    // sub sprite (flips left/right without mirroring the thought text)
    let sprite = ce('div');
    sprite.id = whichData.id + '_sprite';
    sprite.style.width = '100%';
    sprite.style.height = '100%';
    sprite.style.backgroundImage = "url('" + whichData.texture + "')";
    sprite.style.backgroundSize = 'contain';
    sprite.style.backgroundRepeat = 'no-repeat';
    sprite.style.backgroundPosition = 'center bottom';
    sprite.style.pointerEvents = 'none';
    sprite.style.margin = '0px';
    sprite.style.padding = '0px';
    player.append(sprite);

    // sub thought bubble (floats directly over their head)
    let bubble = ce('div');
    bubble.id = whichData.id + '_thought';
    bubble.style.position = 'absolute';
    bubble.style.bottom = '100%';
    bubble.style.left = '50%';
    bubble.style.transform = 'translateX(-50%)';
    bubble.style.marginBottom = '8px';
    bubble.style.padding = '6px 12px';
    bubble.style.backgroundColor = 'rgba(30, 30, 30, 0.8)';
    bubble.style.color = 'rgb(255, 255, 255)';
    bubble.style.border = '2px solid rgb(255, 255, 255)';
    bubble.style.borderRadius = '12px';
    bubble.style.fontFamily = 'Arial, sans-serif';
    bubble.style.fontSize = '16px';
    bubble.style.fontWeight = 'bold';
    bubble.style.whiteSpace = 'nowrap';
    bubble.style.pointerEvents = 'none';
    bubble.style.display = 'none';
    player.append(bubble);

    ge('gameBoard').append(player);

    makeElementDraggable(player);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

