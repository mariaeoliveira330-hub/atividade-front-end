const movieList = document.querySelector('.movie-list');

const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

nextBtn.addEventListener('click', () => {

    movieList.scrollLeft += 500;

});

prevBtn.addEventListener('click', () => {

    movieList.scrollLeft -= 500;

});