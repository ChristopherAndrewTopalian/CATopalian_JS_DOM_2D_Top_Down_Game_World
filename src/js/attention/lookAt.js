// lookAt.js

function lookAt(observerId, targetId)
{
    let observer = ge(observerId);
    let sprite = ge(observerId + '_sprite');
    let target = ge(targetId);

    if (!observer || !sprite || !target)
    {
        return;
    }

    observer.dataset.lookingAt = targetId;

    let defaultFacing = observer.dataset.defaultFacing || 'right';
    let targetIsLeft = target.offsetLeft < observer.offsetLeft;

    if (targetIsLeft)
    {
        sprite.style.transform = (defaultFacing === 'right') ? 'scaleX(-1)' : 'scaleX(1)';
    }
    else
    {
        sprite.style.transform = (defaultFacing === 'right') ? 'scaleX(1)' : 'scaleX(-1)';
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

