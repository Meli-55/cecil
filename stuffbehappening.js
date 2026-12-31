const pageturns = document.querySelectorAll('.pageturn');
pageturns.forEach((pageturn, index) => {
    pageturn.addEventListener('click', () => {
        const isTurned = pageturn.classList.toggle('turned');
        setTimeout(() => {
            pageturn.style.zIndex = isTurned ? index + 1 : pageturns.length - index;
        }, 400);
        });
    })
