// teriMind.js

function teriMind()
{
    let self = ge('teri');
    let timeSinceBump = Date.now() - Number(self.dataset.bumpedTime || 0);

    // React first if someone just bumped into her
    if (timeSinceBump < 1500 && self.dataset.bumpedBy)
    {
        lookAt('teri', self.dataset.bumpedBy);
        think('teri', 'Hey, watch it!');
        return;
    }

    let distToJoan = getDistance('teri', 'joan');

    if (distToJoan < 160)
    {
        lookAt('teri', 'joan');
        think('teri', 'Hi Joan!');
    }
    else if (distToJoan < 350)
    {
        lookAt('teri', 'joan');
        think('teri', 'I see Joan over there.');
    }
    else
    {
        self.dataset.lookingAt = 'nobody';
        think('teri', 'Nice quiet day...');
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherAndrewTopalian
// https://github.com/ChristopherTopalian
// https://sites.google.com/view/CollegeOfScripting

