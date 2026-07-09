document.querySelectorAll('.butterfly').forEach(function (el) {

    el.addEventListener('mouseover', function () {

        el.style.left = Math.random() * 800 + 'px';
        el.style.top = Math.random() * 450 + 'px';

    });

});

document.querySelectorAll('.foo').forEach(function (el) {

    el.addEventListener('mouseover', function () {

        el.style.left = 360 + Math.random() * 400 + 'px';
        el.style.top = 190 + Math.random() * 100 + 'px';

    });

});