// moveActivePlayer.js

function moveActivePlayer()
{
    let player = ge(activePlayer);
    let sprite = ge(activePlayer + '_sprite');

    if (!player || !sprite)
    {
        return;
    }

    let speed = Number(player.dataset.speed) || 4;

    // Check what ground the player's feet are standing on
    let surface = getSurfaceUnder(player);

    if (surface)
    {
        let multiplier = Number(surface.dataset.speedMultiplier) || 1;
        speed = speed * multiplier;
        player.dataset.onSurface = surface.dataset.surfaceType;
    }
    else
    {
        player.dataset.onSurface = 'grass';
    }

    let moveX = 0;
    let moveY = 0;

    if (keys.w)
    {
        moveY -= 1;
    }
    if (keys.s)
    {
        moveY += 1;
    }
    if (keys.a)
    {
        moveX -= 1;
        sprite.style.transform = 'scaleX(-1)';
    }
    if (keys.d)
    {
        moveX += 1;
        sprite.style.transform = 'scaleX(1)';
    }

    // Keep diagonal walking the exact same speed
    if (moveX !== 0 && moveY !== 0)
    {
        speed = speed * 0.7071;
    }

    if (moveX !== 0)
    {
        moveAxis(player, moveX * speed, 0);
    }

    if (moveY !== 0)
    {
        moveAxis(player, 0, moveY * speed);
    }

    // Keep inside the world and move the camera
    if (moveX !== 0 || moveY !== 0)
    {
        keepInWorld(player);
        cameraFollow(activePlayer);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

