// moveAxis.js

function moveAxis(player, stepX, stepY)
{
    let oldLeft = parseFloat(player.style.left) || 0;
    let oldTop = parseFloat(player.style.top) || 0;

    player.style.left = (oldLeft + stepX) + 'px';
    player.style.top = (oldTop + stepY) + 'px';

    let hit = getHitSolid(player);

    // Clear path - keep the step
    if (!hit)
    {
        return;
    }

    // Record the physical bump right on both DOM elements
    let now = Date.now();
    hit.dataset.bumpedBy = player.id;
    hit.dataset.bumpedTime = now;
    player.dataset.bumpedInto = hit.id;
    player.dataset.bumpedIntoTime = now;

    // Undo player step before calculating push
    player.style.left = oldLeft + 'px';
    player.style.top = oldTop + 'px';

    let pusherMass = Number(player.dataset.mass) || 1;
    let targetMass = Number(hit.dataset.mass) || 1000;

    let ratio = pusherMass / (pusherMass + targetMass);
    let pushX = stepX * ratio;
    let pushY = stepY * ratio;

    // Too heavy to budge
    if (Math.abs(pushX) < 0.1 && Math.abs(pushY) < 0.1)
    {
        return;
    }

    // Try nudging the target
    let hitOldLeft = parseFloat(hit.style.left) || 0;
    let hitOldTop = parseFloat(hit.style.top) || 0;

    hit.style.left = (hitOldLeft + pushX) + 'px';
    hit.style.top = (hitOldTop + pushY) + 'px';

    keepInWorld(hit);

    // If the target bumped into a wall or someone else, put it back
    if (getHitSolid(hit))
    {
        hit.style.left = hitOldLeft + 'px';
        hit.style.top = hitOldTop + 'px';
        return;
    }

    // Move the player forward by the exact distance the target budged
    let movedX = (parseFloat(hit.style.left) || 0) - hitOldLeft;
    let movedY = (parseFloat(hit.style.top) || 0) - hitOldTop;

    player.style.left = (oldLeft + movedX) + 'px';
    player.style.top = (oldTop + movedY) + 'px';
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

