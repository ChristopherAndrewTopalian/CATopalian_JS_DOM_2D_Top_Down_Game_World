// think.js

function think(whichId, whichMessage)
{
    let person = ge(whichId);
    let bubble = ge(whichId + '_thought');

    if (!person || !bubble)
    {
        return;
    }

    person.dataset.thought = whichMessage;

    if (whichMessage === '')
    {
        bubble.style.display = 'none';
    }
    else
    {
        bubble.textContent = whichMessage;
        bubble.style.display = 'block';
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

