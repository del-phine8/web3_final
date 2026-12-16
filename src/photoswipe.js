// importer la librairie gsap



import PhotoSwipeLightbox from 'photoswipe/lightbox';
import 'photoswipe/style.css';

const lightbox = new PhotoSwipeLightbox({
    gallery: '#ma-galerie',
    children: 'a',
    pswpModule: () => import('photoswipe')
});

lightbox.init();
